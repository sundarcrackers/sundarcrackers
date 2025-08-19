import React, { useState, useRef, useEffect } from "react";
import { jsPDF } from "jspdf";
import {
  Download,
  DownloadIcon,
  PhoneCall,
  Plus,
  Trash,
  Upload,
  ChevronUp,
  ChevronDown,
} from "lucide-react";
import Image from "next/image";
import Header from "@/components/Header/Header";

interface Product {
  id: number;
  productname: string;
  productPrice: string;
  productCount?: number;
  packagingType?: string;
  category: string;
  maxquantity?: number;
}

const PriceListGenerator = () => {
  const [companyDetails, setCompanyDetails] = useState({
    name: "Pencil Fireworks",
    address: "5/288/33, Anuppankulam Main Road, Sivakasi.626189",
    mobiles: ["+91 93604 27373", "+91 6380755706"],
  });
  const [logo, setLogo] = useState<string | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [productList, setProductList] = useState<Product[]>([]);
  const [categoryOrder, setCategoryOrder] = useState<string[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const productResponse = await fetch("/api/wholesaleproduct");
        if (productResponse.ok) {
          const productData = await productResponse.json();
          const activeProducts = productData.data;
          activeProducts.sort(
            (a: Product, b: Product) =>
              parseFloat(a.productPrice) - parseFloat(b.productPrice)
          );

          setProductList(activeProducts);

          // Get unique categories in order of appearance
          const uniqueCategories = activeProducts
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            .map((p: { category: any }) => p.category)
            .filter(
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              (value: any, index: any, self: string | any[]) =>
                self.indexOf(value) === index
            );

          setCategoryOrder(uniqueCategories);
        }
      } catch (error) {
        console.error("API request failed:", error);
      }
    };

    fetchData();
  }, []);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setCompanyDetails((prev) => ({ ...prev, [name]: value }));
  };

  const handleMobileChange = (index: number, value: string) => {
    const newMobiles = [...companyDetails.mobiles];
    newMobiles[index] = value;
    setCompanyDetails((prev) => ({ ...prev, mobiles: newMobiles }));
  };

  const addMobileField = () => {
    setCompanyDetails((prev) => ({
      ...prev,
      mobiles: [...prev.mobiles, ""],
    }));
  };

  const removeMobileField = (index: number) => {
    if (companyDetails.mobiles.length <= 1) return;
    const newMobiles = [...companyDetails.mobiles];
    newMobiles.splice(index, 1);
    setCompanyDetails((prev) => ({ ...prev, mobiles: newMobiles }));
  };

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setLogoPreview(reader.result as string);
      setLogo(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  // Function to move categories up/down
  const moveCategory = (index: number, direction: "up" | "down") => {
    const newOrder = [...categoryOrder];
    if (direction === "up" && index > 0) {
      [newOrder[index], newOrder[index - 1]] = [
        newOrder[index - 1],
        newOrder[index],
      ];
    } else if (direction === "down" && index < newOrder.length - 1) {
      [newOrder[index], newOrder[index + 1]] = [
        newOrder[index + 1],
        newOrder[index],
      ];
    }
    setCategoryOrder(newOrder);
  };

  const generatePDF = () => {
    setIsGenerating(true);

    setTimeout(() => {
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
        compress: true,
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const margin = 10;
      const contentWidth = pdfWidth - margin * 2;
      const primaryColorRGB = { r: 224, g: 36, b: 36 };
      const centerX = pdfWidth / 2;
      const logoSize = 40;
      let yPos = margin;

      // --- Header ---
      if (logo) {
        pdf.addImage(logo, "PNG", margin, yPos, logoSize, logoSize);
      }

      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(22);
      pdf.setTextColor(primaryColorRGB.r, primaryColorRGB.g, primaryColorRGB.b);
      pdf.text(companyDetails.name, centerX, yPos + 12, { align: "center" });

      pdf.setFontSize(10);
      pdf.setTextColor(0, 0, 0);
      pdf.text(` ${companyDetails.mobiles[0]}`, pdfWidth - margin, yPos + 10, {
        align: "right",
      });
      pdf.text(` ${companyDetails?.mobiles[1]}`, pdfWidth - margin, yPos + 15, {
        align: "right",
      });

      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(10);
      pdf.setTextColor(60, 60, 60);
      const addressLines = companyDetails.address.split("\n");
      let addressY = yPos + 20;
      addressLines.forEach((line) => {
        pdf.text(line, centerX, addressY, { align: "center" });
        addressY += 5;
      });

      yPos += logoSize + 10;
      pdf.setDrawColor(primaryColorRGB.r, primaryColorRGB.g, primaryColorRGB.b);
      pdf.setLineWidth(0.5);
      pdf.line(margin, yPos, pdfWidth - margin, yPos);
      yPos += 6;

      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(16);
      pdf.setTextColor(0, 0, 0);
      pdf.text("WHOLESALE PRICE LIST", centerX, yPos, { align: "center" });

      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(10);
      pdf.setTextColor(primaryColorRGB.r, primaryColorRGB.g, primaryColorRGB.b);
      yPos += 8;
      pdf.text(`Date: ${new Date().toLocaleDateString()}`, centerX, yPos, {
        align: "center",
      });

      yPos += 12;

      const colWidths = [15, 70, 20, 20, 20, 25];
      const headers = ["S.NO", "PRODUCT NAME", "CASE", "QTY", "MRP", "AMOUNT"];

      let serialNumber = 1;

      const renderTableHeader = () => {
        pdf.setFillColor(60, 60, 60);
        pdf.setDrawColor(0);
        pdf.rect(margin, yPos, contentWidth, 7, "FD");
        pdf.setTextColor(255, 255, 255);
        pdf.setFontSize(10);
        pdf.setFont("helvetica", "bold");

        let xPos = margin;
        headers.forEach((header, idx) => {
          pdf.text(header, xPos + colWidths[idx] / 2, yPos + 4.5, {
            align: "center",
          });
          xPos += colWidths[idx];
        });

        yPos += 7;
      };

      // Use ordered categories for PDF generation
      const allProducts = categoryOrder.flatMap((category) =>
        productList
          .filter((p) => p.category === category)
          .map((p) => ({ ...p, category }))
          .sort(
            (a: Product, b: Product) =>
              parseFloat(a.productPrice) - parseFloat(b.productPrice)
          )
      );

      let currentCategory: string | null = null;
      renderTableHeader();

      allProducts.forEach((product) => {
        const discountedPriceString: string = (
          parseFloat(product.productPrice) * 0.1
        ).toFixed(2);

        // If not enough space, create new page
        if (yPos > pdfHeight - 30) {
          pdf.addPage();
          yPos = margin;
          renderTableHeader();
        }

        // New Category Heading
        if (product.category !== currentCategory) {
          yPos += 3;
          pdf.setFillColor(
            primaryColorRGB.r,
            primaryColorRGB.g,
            primaryColorRGB.b
          );
          pdf.rect(margin, yPos, contentWidth, 8, "F");
          pdf.setTextColor(255, 255, 255);
          pdf.setFont("helvetica", "bold");
          pdf.setFontSize(12);
          pdf.text(product.category.toUpperCase(), centerX, yPos + 5, {
            align: "center",
          });
          yPos += 10;
          currentCategory = product.category;
        }

        // Draw row background and borders
        const fillColor = serialNumber % 2 === 0 ? 255 : 245;
        pdf.setFillColor(fillColor, fillColor, fillColor);
        pdf.setDrawColor(0);
        pdf.rect(margin, yPos, contentWidth, 12, "FD");

        let cellX = margin;
        colWidths.forEach((width) => {
          pdf.rect(cellX, yPos, width, 12, "D");
          cellX += width;
        });

        // Content
        pdf.setFont("helvetica", "normal");
        pdf.setFontSize(9);
        pdf.setTextColor(0, 0, 0);

        let textX = margin;
        pdf.text(String(serialNumber), textX + colWidths[0] / 2, yPos + 7, {
          align: "center",
        });

        textX += colWidths[0];
        pdf.text(product.productname, textX + 2, yPos + 7);

        textX += colWidths[1];
        pdf.text("1 Case", textX + colWidths[2] / 2, yPos + 7, {
          align: "center",
        });
        textX += colWidths[2];
        pdf.text(
          `${product.productCount} ${product.packagingType}`,
          textX + colWidths[3] / 2,
          yPos + 7,
          { align: "center" }
        );
        textX += colWidths[3];
        pdf.text(discountedPriceString, textX + colWidths[4] / 2, yPos + 7, {
          align: "center",
        });

        textX += colWidths[4];
        pdf.text("", textX + colWidths[5] / 2, yPos + 7, { align: "center" });

        yPos += 12;
        serialNumber++;
      });

      // Footer
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(10);
      pdf.setTextColor(0, 0, 0);
      pdf.text(companyDetails.name, centerX, pdfHeight - 25, {
        align: "center",
      });

      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(8);
      pdf.text(
        companyDetails.address.replace(/\n/g, ", "),
        centerX,
        pdfHeight - 20,
        { align: "center" }
      );
      pdf.text(
        `Phone: ${companyDetails.mobiles.join(", ")}`,
        centerX,
        pdfHeight - 15,
        { align: "center" }
      );
      pdf.text("Thank you for your business!", centerX, pdfHeight - 10, {
        align: "center",
      });

      pdf.save(`${companyDetails.name.replace(/\s+/g, "_")}_PriceList.pdf`);
      setIsGenerating(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen">
      <Header />
      <div className="max-w-4xl mx-auto  bg-gradient-to-br from-red-50 to-orange-50 rounded-xl shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-red-600 to-orange-500 p-6 text-white">
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <DownloadIcon className="text-yellow-200" />
            Price List Generator
          </h1>
          <p className="mt-2 opacity-90">
            Customize your company details and generate a professional price
            list PDF
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6">
          {/* Company Details Form */}
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center">
                  <span className="text-red-600 text-sm">1</span>
                </div>
                Company Information
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Company Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={companyDetails.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition"
                    placeholder="Enter company name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Address
                  </label>
                  <textarea
                    name="address"
                    value={companyDetails.address}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition"
                    placeholder="Enter company address"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Use new lines for separate address lines
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Contact Numbers
                  </label>
                  <div className="space-y-2">
                    {companyDetails.mobiles.map((mobile, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="flex-1">
                          <input
                            type="text"
                            value={mobile}
                            onChange={(e) =>
                              handleMobileChange(index, e.target.value)
                            }
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition"
                            placeholder={`Mobile #${index + 1}`}
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => removeMobileField(index)}
                          className="p-2 text-gray-500 hover:text-red-600 transition-colors"
                          disabled={companyDetails.mobiles.length <= 1}
                        >
                          <Trash />
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={addMobileField}
                      className="mt-1 flex items-center text-sm text-red-600 hover:text-red-800 transition-colors"
                    >
                      <Plus className="mr-1" /> Add another number
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center">
                  <span className="text-red-600 text-sm">2</span>
                </div>
                Company Logo
              </h2>

              <div className="flex items-center gap-6">
                <div className="flex flex-col items-center">
                  <button
                    onClick={triggerFileInput}
                    className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-6 py-3 rounded-lg shadow-md hover:from-red-600 hover:to-orange-600 transition-all flex items-center gap-2"
                  >
                    <Upload /> Upload Logo
                  </button>
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleLogoChange}
                    accept="image/*"
                    className="hidden"
                  />
                  <p className="text-xs text-gray-500 mt-2">
                    PNG, JPG (max 2MB)
                  </p>
                </div>

                {logoPreview && (
                  <div className="flex flex-col items-center">
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-2">
                      <Image
                        src={logoPreview}
                        alt="Logo preview"
                        width={100}
                        height={100}
                        className="h-20 w-auto object-contain"
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-1">Logo Preview</p>
                  </div>
                )}
              </div>
            </div>

            {/* Category Ordering Section */}
            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center">
                  <span className="text-red-600 text-sm">3</span>
                </div>
                Category Order
              </h2>

              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <p className="text-sm text-gray-600 mb-3">
                  Reorder categories for your price list:
                </p>

                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {categoryOrder.map((category, index) => (
                    <div
                      key={category}
                      className="flex items-center justify-between bg-gray-50 p-3 rounded-md border"
                    >
                      <span className="font-medium text-gray-800">
                        {category}
                      </span>
                      <div className="flex gap-1">
                        <button
                          type="button"
                          onClick={() => moveCategory(index, "up")}
                          disabled={index === 0}
                          className={`p-1 rounded ${
                            index === 0
                              ? "text-gray-300 cursor-not-allowed"
                              : "text-gray-600 hover:bg-gray-200"
                          }`}
                        >
                          <ChevronUp size={18} />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveCategory(index, "down")}
                          disabled={index === categoryOrder.length - 1}
                          className={`p-1 rounded ${
                            index === categoryOrder.length - 1
                              ? "text-gray-300 cursor-not-allowed"
                              : "text-gray-600 hover:bg-gray-200"
                          }`}
                        >
                          <ChevronDown size={18} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Preview Section */}
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center">
                <span className="text-red-600 text-sm">4</span>
              </div>
              Price List Preview
            </h2>

            <div className="bg-gradient-to-br from-gray-50 to-gray-100 border-2 border-dashed border-gray-300 rounded-xl p-6 h-full">
              <div className="flex flex-col items-center">
                <div className="bg-white rounded-lg shadow-md p-6 w-full max-w-xs">
                  <div className="flex items-center justify-center mb-4">
                    {logoPreview ? (
                      <Image
                        src={logoPreview}
                        alt="Company Logo"
                        className="h-16 w-auto"
                        width={100}
                        height={100}
                      />
                    ) : (
                      <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16 flex items-center justify-center text-gray-400">
                        Logo
                      </div>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-center text-red-600 mb-2">
                    {companyDetails.name}
                  </h3>

                  <div className="text-center text-sm text-gray-600 mb-4">
                    {companyDetails.address.split("\n").map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>

                  <div className="flex flex-wrap justify-center gap-3 mb-4">
                    {companyDetails.mobiles.map((mobile, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-1 text-sm bg-gray-100 px-3 py-1 rounded-full"
                      >
                        <PhoneCall className="text-green-600" />
                        <span>{mobile}</span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t-2 border-red-200 pt-4 mt-4">
                    <h4 className="text-center font-bold text-gray-800">
                      PRODUCTS PRICE LIST
                    </h4>
                  </div>

                  <div className="mt-4 space-y-2 max-h-60 overflow-y-auto">
                    {categoryOrder.map((category) => (
                      <div
                        key={category}
                        className="bg-red-600 text-white px-3 py-1 rounded"
                      >
                        <p className="font-bold text-sm">{category}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={generatePDF}
                  disabled={isGenerating}
                  className={`mt-8 px-8 py-3 rounded-lg font-bold text-white shadow-lg transition-all transform hover:scale-105 ${
                    isGenerating
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600"
                  } flex items-center gap-2`}
                >
                  {isGenerating ? (
                    <>
                      <svg
                        className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Generating...
                    </>
                  ) : (
                    <>
                      <Download /> Download Price List
                    </>
                  )}
                </button>

                <p className="text-xs text-gray-500 mt-4 text-center">
                  Click to generate a PDF with {productList.length} products
                  across {categoryOrder.length} categories
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 p-6 border-t border-gray-200">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-gray-600">
              <span>Need help? Contact support</span>
            </div>
            <div className="text-sm text-gray-500">
              PDF generator v1.0 • All data remains on your device
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default PriceListGenerator;
