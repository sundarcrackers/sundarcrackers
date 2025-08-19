/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, useEffect, useRef } from "react";
import BusinessDetails from "@/components/business_details/BusinessDetails";
import html2canvas from "html2canvas";
import Swal from "sweetalert2";
import printJS from "print-js";
import Image from "next/image";
import ScrollButtons from "@/components/ScrollButtons/ScrollButtons";

// type
interface DataItem {
  id: number;
  productname: string;
  productPrice: number;
  quantity: number;
  maxquantity: number;
  productCount: number; // Items per case
  cases: number; // Number of cases
  category: string;
  isCustom?: boolean; // Flag for custom products
}

const InvoiceGenerator: React.FC = () => {
  // State management
  const [products, setProducts] = useState<DataItem[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [invoiceItems, setInvoiceItems] = useState<DataItem[]>([]);
  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    address: "",
    city: "",
    mobile: "",
  });
  const [allCustomers, setAllCustomers] = useState<any[]>([]);

  const [packageChargeRate, setPackageChargeRate] = useState(6);
  const [discountPercentage, setDiscountPercentage] = useState(0); // Changed to percentage
  const [showPreview, setShowPreview] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [invoiceNumber, setInvoiceNumber] = useState("001");
  const [customProduct, setCustomProduct] = useState({
    name: "",
    price: "",
    cases: 1,
    itemsPerCase: 500, // Default items per case
  });

  const componentRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Fetch invoice number
  useEffect(() => {
    const fetchLastInvoiceNumber = async () => {
      try {
        const response = await fetch("/api/sendSheet");
        if (response.ok) {
          const data = await response.json();
          setAllCustomers(data.orders || []);

          const currentYear = new Date().getFullYear().toString();
          const suffixes = data.orders
            .filter((order: any) => order.id.toString().startsWith(currentYear))
            .map((order: any) => parseInt(order.id.toString().slice(4)))
            .filter((num: number) => !isNaN(num));

          const maxSuffix = suffixes.length > 0 ? Math.max(...suffixes) : 0;
          setInvoiceNumber((maxSuffix + 1).toString().padStart(3, "0"));
        }
      } catch (error) {
        console.error("Error fetching invoice number:", error);
      }
    };

    fetchLastInvoiceNumber();
  }, []);

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("/api/wholesaleproduct");
        if (response.ok) {
          const data = await response.json();
          setProducts(data.data);
        }
      } catch (error) {
        console.error("Failed to fetch products:", error);
      }
    };

    fetchProducts();
  }, []);

  // Add product to invoice
  const addProductToInvoice = (product: DataItem) => {
    const existingItem = invoiceItems.find((item) => item.id === product.id);

    if (existingItem) {
      setInvoiceItems((items) =>
        items.map((item) =>
          item.id === product.id ? { ...item, cases: item.cases + 1 } : item
        )
      );
    } else {
      setInvoiceItems([
        ...invoiceItems,
        {
          ...product,
          cases: 1,
          quantity: product.productCount,
          productPrice: product.productPrice * 0.1,
        },
      ]);
    }

    setSearchTerm("");
  };

  // Calculate totals
  const calculateSubtotal = () => {
    return invoiceItems.reduce(
      (total, item) =>
        total + item.productPrice * item.cases * item.productCount,
      0
    );
  };

  const calculatePackageCharge = () => {
    return calculateSubtotal() * (packageChargeRate / 100);
  };

  const calculateDiscountAmount = () => {
    const subtotal = calculateSubtotal();
    const packageCharge = calculatePackageCharge();
    return (subtotal + packageCharge) * (discountPercentage / 100);
  };

  const calculateTotal = () => {
    const subtotal = calculateSubtotal();
    const packageCharge = calculatePackageCharge();
    const discount = calculateDiscountAmount();
    return subtotal + packageCharge - discount;
  };

  // Save order
  const saveOrder = async () => {
    if (!customerInfo.name || !customerInfo.mobile) {
      Swal.fire(
        "Error",
        "Please enter customer name and mobile number",
        "error"
      );
      return;
    }

    setIsSubmitting(true);

    try {
      const orderData = {
        name: customerInfo.name,
        address: customerInfo.address,
        city: customerInfo.city,
        mobileNumber: customerInfo.mobile,
        whatsappNumber: customerInfo.mobile,
        packageCharge: calculatePackageCharge(),
        discount: calculateDiscountAmount(), // Include discount
        totalPrice: calculateTotal(),
        orderList: invoiceItems.map((item) => ({
          productname: item.productname,
          cases: item.cases,
          quantity: item.cases * item.productCount,
          price: item.productPrice,
        })),
        orderStatus: "Pending",
      };

      const response = await fetch("/api/sendSheet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      });
      console.log("response", response);
      if (response.ok) {
        Swal.fire("Success", "Order saved successfully!", "success");
        // Reset form
        setInvoiceItems([]);
        setCustomerInfo({ name: "", address: "", city: "", mobile: "" });
        setDiscountPercentage(0); // Reset discount
      } else {
        throw new Error("Failed to save order");
      }
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      Swal.fire("Error", "Failed to save order", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Export functions
  const downloadAsPNG = async () => {
    if (componentRef.current) {
      const canvas = await html2canvas(componentRef.current, { scale: 2 });
      const link = document.createElement("a");
      link.href = canvas.toDataURL("image/png");
      link.download = `invoice-${invoiceNumber}.png`;
      link.click();
    }
  };

  const printInvoice = () => {
    printJS({
      printable: "print-area",
      type: "html",
      targetStyles: ["*"],
      scanStyles: true,
      header: null,
      showModal: false,
      style: `@page { margin: 0; }`,
    });
  };

  // Filter products based on search term
  const filteredProducts = products.filter(
    (product) =>
      product.productname.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Handle items per case change
  const handleItemsPerCaseChange = (index: number, value: number) => {
    const updatedItems = [...invoiceItems];
    updatedItems[index].productCount = value;
    setInvoiceItems(updatedItems);
  };

  return (
    <div className="container mx-auto p-4 max-w-6xl">
      <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-pink-800">
            Invoice Generator
          </h1>
          <div className="flex items-center space-x-4">
            <span className="bg-pink-100 text-pink-800 px-3 py-1 rounded-full">
              Invoice: {new Date().getFullYear()}
              {invoiceNumber}
            </span>
            <button
              onClick={() => setShowPreview(true)}
              disabled={invoiceItems.length === 0}
              className={`px-4 py-2 rounded-lg font-medium ${
                invoiceItems.length > 0
                  ? "bg-pink-600 hover:bg-pink-700 text-white"
                  : "bg-gray-200 text-gray-500 cursor-not-allowed"
              }`}
            >
              Preview
            </button>
          </div>
        </div>
        {/* Customer Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Customer Name*
            </label>
            <input
              type="text"
              className="w-full p-2 border border-gray-300 rounded-lg"
              value={customerInfo.name}
              onChange={(e) =>
                setCustomerInfo({ ...customerInfo, name: e.target.value })
              }
              required
            />
          </div>
          {customerInfo.name && (
            <div className="relative">
              <div className="absolute z-10 bg-white border border-gray-300 rounded-md w-full max-h-40 overflow-auto">
                {allCustomers
                  .filter((customer) =>
                    customer.name
                      ?.toLowerCase()
                      .includes(customerInfo.name.toLowerCase())
                  )
                  .slice(0, 5)
                  .map((customer, index) => (
                    <div
                      key={index}
                      className="p-2 hover:bg-pink-50 cursor-pointer"
                      onClick={() =>
                        setCustomerInfo({
                          name: customer.name || "",
                          address: customer.address || "",
                          city: customer.city || "",
                          mobile: customer.mobileNumber || "",
                        })
                      }
                    >
                      <div className="font-semibold">{customer.name}</div>
                      <div className="text-sm text-gray-500">
                        {customer.city} | {customer.mobileNumber}
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Mobile Number*
            </label>
            <input
              type="tel"
              className="w-full p-2 border border-gray-300 rounded-lg"
              value={customerInfo.mobile}
              onChange={(e) =>
                setCustomerInfo({ ...customerInfo, mobile: e.target.value })
              }
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Address
            </label>
            <input
              type="text"
              className="w-full p-2 border border-gray-300 rounded-lg"
              value={customerInfo.address}
              onChange={(e) =>
                setCustomerInfo({ ...customerInfo, address: e.target.value })
              }
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              City
            </label>
            <input
              type="text"
              className="w-full p-2 border border-gray-300 rounded-lg"
              value={customerInfo.city}
              onChange={(e) =>
                setCustomerInfo({ ...customerInfo, city: e.target.value })
              }
            />
          </div>
        </div>

        {/* Products Section */}
        <div className="mb-6">
          <div className="relative mb-4">
            <input
              ref={searchInputRef}
              type="text"
              className="w-full p-3 border border-gray-300 rounded-lg"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button
                className="absolute right-3 top-3 text-gray-500"
                onClick={() => setSearchTerm("")}
              >
                ✕
              </button>
            )}
          </div>

          {searchTerm && filteredProducts.length > 0 && (
            <div className="mt-2 border border-gray-200 rounded-lg max-h-60 overflow-y-auto">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="p-3 hover:bg-pink-50 cursor-pointer border-b flex justify-between items-center"
                  onClick={() => addProductToInvoice(product)}
                >
                  <div>
                    <div className="font-medium">{product.productname}</div>
                    <div className="text-sm text-gray-500">
                      ₹{product.productPrice * 0.1} | {product.category} |
                      {product.productCount} items/case
                    </div>
                  </div>
                  <button className="bg-pink-100 text-pink-700 px-3 py-1 rounded-full text-sm">
                    Add
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Custom Product Form */}
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <h3 className="font-medium mb-3">Add Custom Product</h3>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              <div>
                <label className="block text-sm text-gray-700 mb-1">
                  Product Name
                </label>
                <input
                  type="text"
                  className="w-full p-2 border border-gray-300 rounded"
                  placeholder="Product name"
                  value={customProduct.name}
                  onChange={(e) =>
                    setCustomProduct({ ...customProduct, name: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-1">
                  Price (₹)
                </label>
                <input
                  type="number"
                  className="w-full p-2 border border-gray-300 rounded"
                  placeholder="0.00"
                  value={customProduct.price}
                  onChange={(e) =>
                    setCustomProduct({
                      ...customProduct,
                      price: e.target.value,
                    })
                  }
                />
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-1">
                  Cases
                </label>
                <input
                  type="number"
                  min="1"
                  className="w-full p-2 border border-gray-300 rounded"
                  value={customProduct.cases}
                  onChange={(e) =>
                    setCustomProduct({
                      ...customProduct,
                      cases: parseInt(e.target.value) || 1,
                    })
                  }
                />
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-1">
                  Items/Case
                </label>
                <input
                  type="number"
                  min="1"
                  className="w-full p-2 border border-gray-300 rounded"
                  value={customProduct.itemsPerCase}
                  onChange={(e) =>
                    setCustomProduct({
                      ...customProduct,
                      itemsPerCase: parseInt(e.target.value) || 500,
                    })
                  }
                />
              </div>
              <div className="flex items-end">
                <button
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded disabled:opacity-50"
                  disabled={!customProduct.name || !customProduct.price}
                  onClick={() => {
                    setInvoiceItems([
                      ...invoiceItems,
                      {
                        id: Date.now(),
                        productname: customProduct.name,
                        productPrice: parseFloat(customProduct.price),
                        cases: customProduct.cases,
                        productCount: customProduct.itemsPerCase,
                        maxquantity:
                          customProduct.cases * customProduct.itemsPerCase,
                        category: "Custom",
                        isCustom: true,
                        quantity: customProduct.itemsPerCase,
                      },
                    ]);
                    setCustomProduct({
                      name: "",
                      price: "",
                      cases: 1,
                      itemsPerCase: 500,
                    });
                  }}
                >
                  Add Custom
                </button>
              </div>
            </div>
          </div>
        </div>
        {searchTerm && filteredProducts.length > 0 && (
          <div className="mt-2 border border-gray-200 rounded-lg max-h-60 overflow-y-auto">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="p-3 hover:bg-pink-50 cursor-pointer border-b flex justify-between items-center"
                onClick={() => addProductToInvoice(product)}
              >
                <div>
                  <div className="font-medium">{product.productname}</div>
                  <div className="text-sm text-gray-500">
                    ₹{product.productPrice * 0.1} | {product.category} |
                    {product.productCount} items/case
                  </div>
                </div>
                <button className="bg-pink-100 text-pink-700 px-3 py-1 rounded-full text-sm">
                  Add
                </button>
              </div>
            ))}
          </div>
        )}
        {/* Invoice Items Table with scroll container */}
        <div className="overflow-x-auto relative">
          <div>
            <table className="w-full">
              <thead className="bg-gray-100 sticky top-0">
                <tr>
                  <th className="text-left p-3">Product</th>
                  <th className="text-center p-3">Cases</th>
                  <th className="text-center p-3">Items/Case</th>
                  <th className="text-center p-3">Total Qty</th>
                  <th className="text-right p-3">Price</th>
                  <th className="text-right p-3">Total</th>
                  <th className="text-center p-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {invoiceItems.map((item, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="p-3">
                      <div className="font-medium">{item.productname}</div>
                      <div className="text-sm text-gray-500">
                        {item.category}
                      </div>
                    </td>
                    <td className="text-center p-3">
                      <input
                        type="number"
                        min="1"
                        className="w-16 text-center border border-gray-300 rounded p-1"
                        value={item.cases}
                        onChange={(e) => {
                          const cases = parseInt(e.target.value) || 1;
                          const updatedItems = [...invoiceItems];
                          updatedItems[index] = {
                            ...item,
                            cases,
                            maxquantity: cases * item.productCount,
                          };
                          setInvoiceItems(updatedItems);
                        }}
                      />
                    </td>
                    <td className="text-center p-3">
                      <input
                        type="number"
                        min="1"
                        className="w-16 text-center border border-gray-300 rounded p-1"
                        value={item.productCount}
                        onChange={(e) => {
                          const itemsPerCase = parseInt(e.target.value) || 500;
                          handleItemsPerCaseChange(index, itemsPerCase);
                        }}
                        // disabled={!item.isCustom} // Only custom products can change items/case
                      />
                    </td>
                    <td className="text-center p-3">
                      {item.cases * item.productCount}
                    </td>
                    <td className="text-right p-3">
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        className="w-24 text-right border border-gray-300 rounded p-1"
                        value={item.productPrice}
                        onChange={(e) => {
                          const price = parseFloat(e.target.value) || 0;
                          const updatedItems = [...invoiceItems];
                          updatedItems[index] = {
                            ...item,
                            productPrice: price,
                          };
                          setInvoiceItems(updatedItems);
                        }}
                      />
                    </td>
                    <td className="text-right p-3 font-medium">
                      ₹
                      {/* {(
                      item.productPrice *
                      item.cases *
                      item.productCount
                    ).toFixed(2)} */}
                      {(
                        item.productPrice *
                        item.cases *
                        item.productCount
                      ).toLocaleString("en-IN", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </td>
                    <td className="text-center p-3">
                      <button
                        className="text-red-600 hover:text-red-800"
                        onClick={() =>
                          setInvoiceItems((items) =>
                            items.filter((_, i) => i !== index)
                          )
                        }
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Summary Section */}
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <div className="flex justify-between mb-2">
            <span className="font-medium">Subtotal:</span>
            <span>₹{calculateSubtotal().toFixed(2)}</span>
          </div>
          <div className="flex justify-between mb-2">
            <div className="flex items-center">
              <span className="font-medium mr-2">Package Charge:</span>
              <input
                type="number"
                min="0"
                step="0.1"
                className="w-16 border border-gray-300 rounded p-1 text-sm"
                value={packageChargeRate}
                onChange={(e) =>
                  setPackageChargeRate(parseFloat(e.target.value) || 0)
                }
              />
              <span>%</span>
            </div>
            <span>₹{calculatePackageCharge().toFixed(2)}</span>
          </div>

          {/* NEW: Discount input */}
          <div className="flex justify-between mb-2">
            <div className="flex items-center">
              <span className="font-medium mr-2">Discount:</span>
              <input
                type="number"
                min="0"
                step="1"
                className="w-24 border border-gray-300 rounded p-1 text-sm"
                value={discountPercentage}
                onChange={(e) =>
                  setDiscountPercentage(parseFloat(e.target.value) || 0)
                }
              />
              <span className="ml-1">%</span>
            </div>
            <span className="text-red-600">
              {" "}
              -₹{calculateDiscountAmount().toFixed(2)}
            </span>
          </div>

          <div className="flex justify-between pt-2 border-t border-gray-300 font-bold text-lg">
            <span>Total:</span>
            <span>₹{calculateTotal().toFixed(2)}</span>
          </div>
        </div>
        <ScrollButtons />
      </div>

      {/* Preview Modal */}
      {showPreview && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-4xl max-h-[95vh] overflow-auto">
            <div ref={componentRef} id="print-area">
              <div className="flex justify-between items-start mt-4">
                <BusinessDetails />
              </div>
              <div className="text-right mr-5">
                <div className="mb-2">
                  <span className="font-semibold">Invoice No:</span>{" "}
                  {new Date().getFullYear()}
                  {invoiceNumber}
                </div>
                <div>
                  <span className="font-semibold">Date:</span>{" "}
                  {new Date().toLocaleDateString("en-IN")}
                </div>
              </div>

              {/* Customer Information Section */}
              <div className="p-6 bg-gray-50">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                    <h3 className="font-bold text-gray-800 mb-3 text-lg border-b border-gray-200 pb-2">
                      Bill To:
                    </h3>
                    <div className="space-y-1 text-gray-700">
                      <div className="font-semibold text-gray-900">
                        {customerInfo.name}
                      </div>
                      <div>{customerInfo.address}</div>
                      <div>{customerInfo.city}</div>
                      <div className="flex items-center mt-2">
                        <span className="font-medium text-gray-600">
                          Mobile:
                        </span>
                        <span className="ml-2 font-semibold text-pink-600">
                          {customerInfo.mobile}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                    <h3 className="font-bold text-gray-800 mb-3 text-lg border-b border-gray-200 pb-2">
                      Ship To:
                    </h3>
                    <div className="space-y-1 text-gray-700">
                      <div>{customerInfo.address}</div>
                      <div>{customerInfo.city}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Items Table */}
              <div className="p-6">
                <div>
                  <table className="w-full border-collapse border border-gray-300 shadow-sm rounded-lg overflow-hidden">
                    <thead>
                      <tr className="bg-gradient-to-r from-gray-700 to-gray-800 text-white">
                        <th className="border border-gray-400 p-3 text-left font-bold">
                          #
                        </th>
                        <th className="border border-gray-400 p-3 text-left font-bold">
                          Product
                        </th>
                        <th className="border border-gray-400 p-3 text-center font-bold">
                          Cases
                        </th>
                        <th className="border border-gray-400 p-3 text-center font-bold">
                          Items/Case
                        </th>
                        <th className="border border-gray-400 p-3 text-center font-bold">
                          Total Qty
                        </th>
                        <th className="border border-gray-400 p-3 text-right font-bold">
                          Price
                        </th>
                        <th className="border border-gray-400 p-3 text-right font-bold">
                          Total
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {invoiceItems.map((item, index) => (
                        <tr
                          key={index}
                          className={`${
                            index % 2 === 0 ? "bg-gray-50" : "bg-white"
                          } hover:bg-pink-50 transition-colors duration-200`}
                        >
                          <td className="border border-gray-300 p-3 text-gray-700 font-medium">
                            {index + 1}
                          </td>
                          <td className="border border-gray-300 p-3 text-gray-800 font-medium">
                            {item.productname}
                          </td>
                          <td className="border border-gray-300 p-3 text-center text-gray-700 font-medium">
                            {item.cases}
                          </td>
                          <td className="border border-gray-300 p-3 text-center text-gray-700 font-medium">
                            {item.productCount}
                          </td>
                          <td className="border border-gray-300 p-3 text-center text-gray-800 font-bold">
                            {item.cases * item.productCount}
                          </td>
                          <td className="border border-gray-300 p-3 text-right text-gray-700 font-medium">
                            ₹{item.productPrice}
                          </td>
                          <td className="border border-gray-300 p-3 text-right font-bold text-pink-600">
                            ₹
                            {/* {(
                              item.productPrice *
                              item.cases *
                              item.productCount
                            ).toFixed(2)} */}
                            {(
                              item.productPrice *
                              item.cases *
                              item.productCount
                            ).toLocaleString("en-IN", {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2,
                            })}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Total Section in Preview */}
              <div className="px-6 pb-6">
                <div className="flex justify-end">
                  <div className="w-full md:w-1/2 bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <div className="space-y-3">
                      <div className="flex justify-between py-2 border-b border-gray-200">
                        <span className="text-gray-700 font-medium">
                          Subtotal:
                        </span>
                        <span className="font-bold text-gray-800">
                          ₹{calculateSubtotal().toFixed(2)}
                        </span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-gray-200">
                        <span className="text-gray-700 font-medium">
                          Package Charge ({packageChargeRate}%):
                        </span>
                        <span className="font-bold text-gray-800">
                          ₹{calculatePackageCharge().toFixed(2)}
                        </span>
                      </div>

                      {/* NEW: Discount in preview */}
                      <div className="flex justify-between py-2 border-b border-gray-200">
                        <span className="text-gray-700 font-medium">
                          Discount:
                        </span>
                        <span className="font-bold text-red-600">
                          -₹{calculateDiscountAmount().toFixed(2)}
                        </span>
                      </div>

                      <div className="flex justify-between py-3 text-xl font-bold border-t-2 border-pink-600 bg-pink-50 px-3 rounded">
                        <span className="text-pink-800">Total:</span>
                        <span className="text-pink-800">
                          ₹{calculateTotal().toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Enhanced Footer Section */}
              <div className="bg-gray-50 p-6 border-t border-gray-200">
                {/* Bank Details Section */}
                <div className="mb-6 bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                  <h3 className="font-bold text-gray-800 mb-3 text-lg border-b border-gray-200 pb-2">
                    Bank Details
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <h1 className="text-gray-600 font-medium w-[50%]">
                          Account Name:
                        </h1>
                        <h1 className="text-gray-800 font-semibold w-[40%]">
                          SUNDARAMOORTHI
                        </h1>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 font-medium w-[50%]">
                          Account Number:
                        </span>
                        <span className="text-gray-800 font-semibold  w-[40%]">
                          1261010000000277
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 font-medium w-[50%]">
                          Account Type:
                        </span>
                        <span className="text-gray-800 font-semibold  w-[40%]">
                          CURRENT A/C
                        </span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-600 font-medium w-[50%]">
                          IFSC Code:
                        </span>
                        <span className="text-gray-800 font-semibold  w-[40%]">
                          KVBL0001261
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 font-medium w-[50%]">
                          Branch:
                        </span>
                        <span className="text-gray-800 font-semibold  w-[40%]">
                          SIVAKASI
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 font-medium w-[50%]">
                          Bank:
                        </span>
                        <span className="text-gray-800 font-semibold  w-[40%]">
                          Karur Vysya Bank (KVB)
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Digital Payment Options */}
                <div className="mb-6 bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                  <h3 className="font-bold text-gray-800 mb-3 text-lg border-b border-gray-200 pb-2">
                    Digital Payment Options
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* GPay Section */}
                    <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <div>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          x="0px"
                          y="0px"
                          width="48"
                          height="48"
                          viewBox="0 0 48 48"
                        >
                          <path
                            fill="#e64a19"
                            d="M42.858,11.975c-4.546-2.624-10.359-1.065-12.985,3.481L23.25,26.927	c-1.916,3.312,0.551,4.47,3.301,6.119l6.372,3.678c2.158,1.245,4.914,0.506,6.158-1.649l6.807-11.789	C48.176,19.325,46.819,14.262,42.858,11.975z"
                          ></path>
                          <path
                            fill="#fbc02d"
                            d="M35.365,16.723l-6.372-3.678c-3.517-1.953-5.509-2.082-6.954,0.214l-9.398,16.275	c-2.624,4.543-1.062,10.353,3.481,12.971c3.961,2.287,9.024,0.93,11.311-3.031l9.578-16.59	C38.261,20.727,37.523,17.968,35.365,16.723z"
                          ></path>
                          <path
                            fill="#43a047"
                            d="M36.591,8.356l-4.476-2.585c-4.95-2.857-11.28-1.163-14.137,3.787L9.457,24.317	c-1.259,2.177-0.511,4.964,1.666,6.22l5.012,2.894c2.475,1.43,5.639,0.582,7.069-1.894l9.735-16.86	c2.017-3.492,6.481-4.689,9.974-2.672L36.591,8.356z"
                          ></path>
                          <path
                            fill="#1e88e5"
                            d="M19.189,13.781l-4.838-2.787c-2.158-1.242-4.914-0.506-6.158,1.646l-5.804,10.03	c-2.857,4.936-1.163,11.252,3.787,14.101l3.683,2.121l4.467,2.573l1.939,1.115c-3.442-2.304-4.535-6.92-2.43-10.555l1.503-2.596	l5.504-9.51C22.083,17.774,21.344,15.023,19.189,13.781z"
                          ></path>
                        </svg>
                      </div>
                      <div>
                        <div className="font-semibold text-gray-800">
                          Google Pay
                        </div>
                        {/* <div className="text-sm text-gray-600">
                          UPI ID: murugan@gpay
                        </div> */}
                        <div className="text-sm text-gray-600 w-[120%]">
                          Phone: +91 97863 41849 <br />
                          {/* +91 8531069487 */}
                        </div>
                      </div>
                    </div>

                    {/* PhonePe Section */}
                    <div className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg border border-purple-200">
                      {/* <div className="bg-purple-600 text-white p-2 rounded-lg"></div> */}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        x="0px"
                        y="0px"
                        width="48"
                        height="48"
                        viewBox="0 0 48 48"
                      >
                        <path
                          fill="#4527a0"
                          d="M42,37c0,2.762-2.238,5-5,5H11c-2.761,0-5-2.238-5-5V11c0-2.762,2.239-5,5-5h26c2.762,0,5,2.238,5,5	V37z"
                        ></path>
                        <path
                          fill="#fff"
                          d="M32.267,20.171c0-0.681-0.584-1.264-1.264-1.264h-2.334l-5.35-6.25	c-0.486-0.584-1.264-0.778-2.043-0.584l-1.848,0.584c-0.292,0.097-0.389,0.486-0.195,0.681l5.836,5.666h-8.851	c-0.292,0-0.486,0.195-0.486,0.486v0.973c0,0.681,0.584,1.506,1.264,1.506h1.972v4.305c0,3.502,1.611,5.544,4.723,5.544	c0.973,0,1.378-0.097,2.35-0.486v3.112c0,0.875,0.681,1.556,1.556,1.556h0.786c0.292,0,0.584-0.292,0.584-0.584V21.969h2.812	c0.292,0,0.486-0.195,0.486-0.486V20.171z M26.043,28.413c-0.584,0.292-1.362,0.389-1.945,0.389c-1.556,0-2.097-0.778-2.097-2.529	v-4.305h4.043V28.413z"
                        ></path>
                      </svg>
                      <div>
                        <div className="font-semibold text-gray-800">
                          PhonePe
                        </div>
                        {/* <div className="text-sm text-gray-600">
                          UPI ID: murugan@phonepe
                        </div> */}
                        {/* <div className="text-sm text-gray-600">
                          Phone: +91 9360427373 +91 6380755706
                        </div> */}
                        <div className="text-sm text-gray-600 w-[120%]">
                          Phone: +91 97863 41849 <br />
                          {/* +91 8531069487 */}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* QR Code Section (Optional) */}
                {/* <div className="mb-6 bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                  <h3 className="font-bold text-gray-800 mb-3 text-lg border-b border-gray-200 pb-2">
                    Quick Payment
                  </h3>
                  <div className="flex items-center justify-center space-x-6">
                    <div className="text-center">
                      <div className="w-32 h-32 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center mb-2">
                        <div className="text-center">
                          <svg
                            className="w-8 h-8 text-gray-400 mx-auto mb-2"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 4v1m6 11h2m-6 0h-2v4h-2v-4H8m0 0H6m6-11V2m0 0h2m-2 0H4m6 11v4h-2v-4h2z"
                            />
                          </svg>
                          <span className="text-xs text-gray-500">QR Code</span>
                        </div>
                      </div>
                      <div className="text-sm text-gray-600">Scan to Pay</div>
                    </div>
                    <div className="text-sm text-gray-600 max-w-xs">
                      <p className="mb-2">
                        Scan this QR code with any UPI app to make instant
                        payment
                      </p>
                      <p className="text-xs text-gray-500">
                        Compatible with GPay, PhonePe, Paytm, BHIM, and other
                        UPI apps
                      </p>
                    </div>
                  </div>
                </div> */}

                {/* Terms and Conditions */}
                {/* <div className="mb-6 bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                  <h3 className="font-bold text-gray-800 mb-3 text-lg border-b border-gray-200 pb-2">
                    Terms & Conditions
                  </h3>
                  <div className="text-sm text-gray-600 space-y-1">
                    <p>• Payment is due within 30 days of invoice date</p>
                    <p>
                      • Interest @2% per month will be charged on overdue
                      amounts
                    </p>
                    <p>• Goods once sold will not be taken back or exchanged</p>
                    <p>• Any disputes subject to Dindigul jurisdiction only</p>
                  </div>
                </div> */}

                {/* Thank You Message */}
                <div className="text-center">
                  <div className="text-lg font-semibold text-gray-800 mb-2">
                    Thank you for your business!
                  </div>
                  <div className="text-sm text-gray-600 mb-4">
                    We appreciate your trust in our services
                  </div>
                  <div className="flex justify-center space-x-4 text-xs text-gray-500">
                    <span>📧 info@sundarcrackers.com</span>
                    <span>📞 +91 8531069487</span>
                    <span>🌐 www.sundarcrackers.com</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Watermark Logo */}
            <Image
              src="/assets/logo.png"
              alt="Sundar CrackersLogo"
              width={200}
              height={200}
              className="absolute inset-0 m-auto opacity-5 pointer-events-none"
            />

            {/* Action Buttons */}
            <div className="bg-gray-50 border-t border-gray-200 p-6 rounded-b-xl">
              <div className="flex flex-wrap justify-end gap-3">
                <button
                  onClick={() => setShowPreview(false)}
                  className="px-6 py-2 border-2 border-gray-300 rounded-lg hover:bg-gray-100 transition-colors duration-200 font-medium text-gray-700"
                >
                  Cancel
                </button>
                <button
                  onClick={saveOrder}
                  disabled={isSubmitting}
                  className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-6 py-2 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium shadow-lg"
                >
                  {isSubmitting ? "Saving..." : "Save Order"}
                </button>
                <button
                  onClick={printInvoice}
                  className="bg-gradient-to-r from-pink-600 to-pink-700 hover:from-pink-700 hover:to-pink-800 text-white px-6 py-2 rounded-lg transition-all duration-200 font-medium shadow-lg"
                >
                  Print
                </button>
                <button
                  onClick={downloadAsPNG}
                  className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-6 py-2 rounded-lg transition-all duration-200 font-medium shadow-lg"
                >
                  Download
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InvoiceGenerator;
