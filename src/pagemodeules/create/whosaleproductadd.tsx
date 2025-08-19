"use client";
import React, { useEffect, useState } from "react";
import Deleteicon from "@/components/Images/Deleteicon";
// import Viewicon from '../Images/Viewicon'
import Editicon from "@/components/Images/Editicon";
import Loadicon from "@/components/Images/Loadicon";
import Createcirecledicon from "@/components/Images/Createcirecledicon";
// import GetPortfolioData from '@/action/Portfolio/GetPortfolio'
import Tableloader from "../../components/tableloader/tableloader";
import CloseIconImage from "@/components/Images/CloseIcon";
import Swal from "sweetalert2";

// type Category = string;
interface DropdownProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
}
const Dropdown: React.FC<DropdownProps> = ({
  label,
  value,
  onChange,
  options,
}) => (
  <div className="mb-4">
    <label className="block  text-gray-700 text-sm font-bold mb-2">
      {label}
    </label>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="shadow-sm border border-gray-300 rounded-md w-full py-2 px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      // className="border rounded-[5px] w-full cursor-pointer focus:border focus:outline-none py-1 md:py-2 px-2 md:px-3 "
      required
    >
      <option value="">Select {label} Category</option>
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  </div>
);

interface DataItem {
  id: number;
  productname: string;
  productname_ta: string;
  productPrice: number;
  //   productDiscountPrice: number;
  quantity: number;
  category: string;
  isactive: boolean;
  productCount?: number;
  packagingType?: string;
  createDate: string;
}
// interface AdminWhosaletproductList {
//   data: DataItem[]
// }
const WhosaletproductList = () => {
  const [data, setData] = useState([]);
  const [openpopup, setopenPopup] = useState<boolean>(false);

  // product
  const [productname, setproductname] = useState<string>("");
  const [productname_ta, setproductname_ta] = useState<string>("");
  const [productPrice, setproductPrice] = useState(0);
  // const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const [isactive, setIsActive] = useState(false);
  const [productCount, setProductCount] = useState<number>(0);
  const quantity = productCount;

  const [packagingType, setPackagingType] = useState<string>("");

  const filteredData = React.useMemo(() => {
    return (
      data?.sort(
        (a: DataItem, b: DataItem) =>
          new Date(b.createDate).getTime() - new Date(a.createDate).getTime()
      ) || // Sort by createDate in descending order
      []
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

  const [category, setCategory] = useState<string>("");
  const [loading, setloading] = useState<boolean>(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [Tableloading, setTableloading] = useState(true);
  const [productcategory, setproductcategory] = useState([]);

  const CategoryOptions: string[] = productcategory.map(
    (item: { category: string }) => item.category
  );
  console.log("CategoryOption1s", CategoryOptions);
  // Calculate total pages based on the current itemsPerPage
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const totalItems = filteredData?.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const tableHeaders = [
    "No",
    "Create Data",
    "Name",
    "price",
    "Category",
    "Packaging Type",
    "Count",
    "Action",
  ];
  // Function to check if all values are filled
  const areAllValuesFilled = () => {
    const values = [
      productname,
      // productImage,
      productPrice,
      //   productDiscountPrice,
      quantity,
      category,
    ];
    return values.every((value) => {
      if (typeof value === "string") {
        return value.trim() !== ""; // Check if string value is not empty after trimming whitespace
      }
      return value !== undefined && value !== null; // Check if non-string value is not undefined or null
    });
  };
  useEffect(() => {
    const GetcategoryDataApi = async () => {
      try {
        const response = await fetch("/api/category", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });
        if (response.ok) {
          const data = await response.json();
          console.log("data", data);
          setproductcategory(data.data);
        }
      } catch (error) {
        console.error("Portfolio API request failed:", error);
        throw error;
      }
    };
    GetProductDataApi();
    GetcategoryDataApi();
  }, []);
  const GetProductDataApi = async () => {
    try {
      const response = await fetch("/api/wholesaleproduct", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (response.ok) {
        const data = await response.json();

        setTableloading(false);
        setData(data.data);
      }
    } catch (error) {
      console.error("Portfolio API request failed:", error);
      throw error;
    }
  };
  useEffect(() => {
    const calculateItemsPerPage = () => {
      const screenWidth = window.innerWidth;
      if (screenWidth > 1400) {
        setItemsPerPage(10);
      } else if (screenWidth >= 600) {
        setItemsPerPage(10);
      } else {
        setItemsPerPage(10);
      }
    };

    calculateItemsPerPage();
    window.addEventListener("resize", calculateItemsPerPage);

    return () => {
      window.removeEventListener("resize", calculateItemsPerPage);
    };
  }, []);
  // DELETE method to remove PortfolioData
  const handleDelete = (contact: DataItem) => {
    Swal.fire({
      title: "Are you sure?",
      html: `Do you want to delete the product:<br><strong>${contact.productname}</strong>?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    }).then((result: { isConfirmed: any }) => {
      if (result.isConfirmed) {
        deleteItem(contact);
      }
    });
  };

  const deleteItem = (contact: DataItem) => {
    try {
      fetch("/api/wholesaleproduct", {
        method: "DELETE",
        body: JSON.stringify({ id: contact.id }),
        headers: {
          "Content-Type": "application/json",
        },
      })
        .then((response) => {
          if (response.ok) {
            Swal.fire({
              icon: "success",
              title: "Deleted!",
              text: `${contact.productname} has been deleted.`,
              showConfirmButton: false,
              timer: 1500,
            });
            GetProductDataApi();
          } else {
            throw new Error("Delete request failed");
          }
        })
        .catch((error) => {
          console.error("Error deleting data:", error);
          Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Something went wrong!",
          });
        });
    } catch (error) {
      console.error("Error sending delete request:", error);
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Something went wrong!",
      });
    }
  };

  // Edit button click to open popup
  const handedit = (portifiloid: number) => {
    setEditId(portifiloid);
    const selectedData = data.find(
      (product: DataItem) => product.id === portifiloid
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ) as any;
    if (selectedData) {
      setCategory(selectedData.category);
      setproductPrice(selectedData.productPrice);
      setproductname(selectedData.productname);
      setproductname_ta(selectedData.productname_ta);

      setIsActive(selectedData.isactive);
      setProductCount(selectedData.productCount || 0);
      setPackagingType(selectedData.packagingType || "");
    }
    setopenPopup(true);
  };
  //
  const handleUpdate = async () => {
    try {
      const response = await fetch("/api/wholesaleproduct", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: editId,
          productname,
          productname_ta,
          //   productPrice.toFixed(2),
          productPrice: productPrice.toString(), // Convert back to number
          quantity,
          category,
          isactive,
          productCount,
          packagingType,
          createDate: new Date().toISOString(), // Adds the current date and time in ISO format
        }),
      });

      if (response.ok) {
        setopenPopup(false);
        setproductPrice(0);
        setproductname("");
        setproductname_ta("");
        setCategory("");
        setProductCount(0);
        setPackagingType("");
        setIsActive(false);

        Swal.fire({
          icon: "success",
          title: "Your work has been updated",
          showConfirmButton: false,
          timer: 1500,
        });
        GetProductDataApi();
        setloading(false);
        // Refresh the data after update
      } else {
        setproductPrice(0);
        setproductname_ta("");
        setproductname("");
        setCategory("");
        setProductCount(0);
        setPackagingType("");
        setIsActive(false);
      }
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      console.error("Unhandle error");
    }
  };
  // Cancel button click to value remove
  const handlecancel = () => {
    setproductPrice(0);
    setproductname("");
    setproductname_ta("");
    setCategory("");
    setEditId(null);
    setopenPopup(false);
    setProductCount(0);
    setPackagingType("");
    setIsActive(false);
  };
  // Create button click to open popup
  const handleCreate = () => {
    setopenPopup(true);
  };
  // Create Button click to create new data
  const handleCreatePost = async (e: { preventDefault: () => void }) => {
    e.preventDefault();
    setloading(true);
    try {
      const productData = {
        productname: productname,
        productname_ta: null,
        productPrice: productPrice.toString(),
        productDiscountPrice: productPrice.toString(),
        quantity: quantity,
        category: category,
        isactive: isactive,
        productCount: productCount,
        packagingType: packagingType,
        createDate: new Date().toISOString(), // Adds the current date and time in ISO format
      };
      console.log("productData", productData);
      const response = await fetch("/api/wholesaleproduct", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(productData),
      });
      console.log("firstresponse", response);
      if (response.ok) {
        setTimeout(() => {
          Swal.fire({
            icon: "success",
            title: "Your work has been saved",
            showConfirmButton: false,
            timer: 1500,
          });
          GetProductDataApi();

          setopenPopup(false);
          setloading(false);
        }, 5000);

        // setloading(true)
      } else {
        const error = await response.json();
        console.error("Error posting data:", error);
        // Handle error, e.g., display an error message to the user
      }
    } catch (error) {
      console.error("Unexpected error:", error);
    }
  };

  // Pagenation prev
  const handlePrevPage = () => {
    if (currentPage > 1) {
      window.scroll(0, 500);
      setCurrentPage(currentPage - 1);
    }
  };
  // Pagenation next
  const handleNextPage = () => {
    if (currentPage < totalPages) {
      window.scroll(0, 500);
      setCurrentPage(currentPage + 1);
    }
  };
  // const handleCategoryChange = (
  //   event: React.ChangeEvent<HTMLSelectElement>
  // ) => {
  //   setSelectedCategory(event.target.value as Category);
  // };
  // const handleActiveFilterChange = (filter: "All" | "Active" | "Inactive") => {
  //   setActiveFilter(filter);
  // };
  return (
    <>
      {/* <div className="flex justify-between items-center mb-4">
        <div className="flex gap-2 items-center">
          <label htmlFor="category-select" className="text-gray-700">
            Filter by Category:
          </label>
          <select
            id="category-select"
            className="border border-gray-300 rounded px-2 py-1"
            value={selectedCategory}
            onChange={handleCategoryChange}
          >
            <option value="All">All Categories</option>
            {CategoryOptions.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div> */}
      <div className="flex justify-end">
        <button
          className="bg-gray-600 cursor-pointer flex gap-2 items-center text-white  py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          type="button"
          onClick={handleCreate}
        >
          <div className="w-[20px]">
            <Createcirecledicon />
          </div>
          Create
        </button>
      </div>
      {/* table data start  */}
      {Tableloading ? (
        <Tableloader />
      ) : (
        <div className="flex flex-col container mx-auto mt-10 ">
          <div className="-m-1.5 overflow-x-auto">
            <div className="p-1.5 min-w-full inline-block align-middle">
              <div className="overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                  <thead>
                    <tr>
                      {tableHeaders.map((header, index) => (
                        <th
                          key={index}
                          scope="col"
                          className=" bg-gray-700 text-white px-2 py-3 text-left md:text-[16px] text-xs font-medium uppercase"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {data?.length === 0 ? (
                      <>
                        <tr>
                          <td className="px-6 py-4 whitespace-nowrap md:text-[16px] text-xs font-medium text-gray-800 dark:text-gray-200">
                            NO DATA
                          </td>
                        </tr>
                      </>
                    ) : (
                      <>
                        {filteredData
                          ?.slice(
                            (currentPage - 1) * itemsPerPage,
                            currentPage * itemsPerPage
                          )
                          ?.map((contact: DataItem, index) => (
                            <>
                              <tr key={index}>
                                <td className=" overflow-auto my-3 mx-2 px-2 whitespace-nowrap md:text-[16px] text-xs font-medium text-gray-800 dark:text-gray-200">
                                  {(currentPage - 1) * itemsPerPage + index + 1}
                                </td>

                                <td className="my-3 mx-2 px-2 whitespace-nowrap md:text-[16px] text-xs font-medium text-gray-800 dark:text-gray-200">
                                  {contact.createDate}
                                </td>
                                <td className="my-3 mx-2 px-2 whitespace-nowrap md:text-[16px] text-xs font-medium text-gray-800 dark:text-gray-200">
                                  {contact.productname}
                                </td>

                                <td className="my-3 mx-2 px-2 overflow-hidden line-clamp-2 md:text-[16px] text-xs text-gray-800 dark:text-gray-200">
                                  {contact.productPrice * 0.1}
                                </td>

                                <td className="my-3 mx-2 px-2  md:text-[16px] text-xs text-gray-800 dark:text-gray-200">
                                  {contact.category}
                                </td>
                                <td className="my-3 mx-2 px-2  md:text-[16px] text-xs text-gray-800 dark:text-gray-200">
                                  {contact.packagingType}
                                </td>
                                <td className="my-3 mx-2 px-2  md:text-[16px] text-xs text-gray-800 dark:text-gray-200">
                                  {contact.productCount}
                                </td>
                                {/* <td className="my-3 mx-2 px-2  md:text-[16px] text-xs text-gray-800 dark:text-gray-200">
                                  {contact.isactive ? "Yes" : "No"}
                                </td> */}
                                <td className="my-3 mx-2 px-2 flex gap-2 md:text-[16px] text-xs text-gray-800 dark:text-gray-200">
                                  <div
                                    className="w-[20px] cursor-pointer"
                                    onClick={() => handedit(contact.id)}
                                  >
                                    <Editicon />
                                  </div>
                                  <div
                                    className="w-[25px] cursor-pointer"
                                    onClick={() => handleDelete(contact)}
                                  >
                                    <Deleteicon />
                                  </div>
                                </td>
                              </tr>
                            </>
                          ))}
                      </>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* table data End  */}
      {/* Pagenation  Start*/}
      <div className="flex justify-center items-center space-x-2 mt-12">
        <button
          className="group flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300 
    text-gray-600 hover:bg-gray-500 hover:text-white 
    disabled:opacity-50 disabled:cursor-not-allowed 
    border border-gray-300 hover:border-gray-500"
          onClick={handlePrevPage}
          disabled={currentPage === 1}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 group-hover:stroke-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>

        {Array.from({ length: totalPages }, (_, i) => {
          const pageNumber = i + 1;
          const isCurrentPage = pageNumber === currentPage;

          return (
            <button
              key={pageNumber}
              className={`
          w-10 h-10  text-sm font-medium transition-all duration-300 
          flex items-center justify-center
          ${
            isCurrentPage
              ? "bg-gray-700 text-white shadow-md"
              : "text-gray-600 hover:bg-blue-100 border border-gray-300"
          }
        `}
              onClick={() => setCurrentPage(pageNumber)}
            >
              {pageNumber}
            </button>
          );
        })}

        <button
          className="group flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300 
    text-gray-600 hover:bg-green-500 hover:text-white 
    disabled:opacity-50 disabled:cursor-not-allowed 
    border border-gray-300 hover:border-green-500"
          onClick={handleNextPage}
          disabled={currentPage === totalPages}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 group-hover:stroke-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
      {/* Pagenation  End */}
      {/* Model  start*/}
      {/* Model  start*/}
      {openpopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm transition-opacity z-50">
          <div
            className="fixed inset-0 w-screen overflow-y-auto"
            onClick={handlecancel}
          />
          <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
            <div className="relative transform rounded-lg bg-white text-left shadow-2xl transition-all max-w-3xl w-full max-h-[90vh] overflow-auto">
              <form>
                {/* Header */}
                <div className="border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 bg-white z-10">
                  <h3
                    className="text-xl font-semibold leading-6 text-gray-900"
                    id="modal-title"
                  >
                    {editId !== null ? "Update Product" : "Create New Product"}
                  </h3>
                  <button
                    type="button"
                    onClick={handlecancel}
                    className="text-gray-400 hover:text-gray-500 focus:outline-none transition-colors"
                  >
                    <CloseIconImage classStyle="h-5 w-5" />
                  </button>
                </div>

                {/* Form Content */}
                <div className="px-6 py-5 space-y-5">
                  {/* Basic Info Section */}
                  <div className="space-y-4">
                    <h4 className="text-sm font-medium text-gray-700 border-b pb-2">
                      Basic Information
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-gray-700 text-sm font-medium mb-1">
                          Product Name (English){" "}
                          <span className="text-red-500">*</span>
                        </label>
                        <input
                          className="shadow-sm border border-gray-300 rounded-md w-full py-2 px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          type="text"
                          placeholder="Enter product name"
                          value={productname}
                          onChange={(e) => setproductname(e.target.value)}
                          required
                        />
                      </div>
                      {/* <div>
                        <label className="block text-gray-700 text-sm font-medium mb-1">
                          Product Name (Tamil){" "}
                          <span className="text-red-500">*</span>
                        </label>
                        <input
                          className="shadow-sm border border-gray-300 rounded-md w-full py-2 px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          type="text"
                          placeholder="Enter product name in Tamil"
                          value={productname_ta}
                          onChange={(e) => setproductname_ta(e.target.value)}
                          required
                        />
                      </div> */}
                    </div>
                  </div>

                  {/* Pricing Section */}
                  <div className="space-y-4">
                    <h4 className="text-sm font-medium text-gray-700 border-b pb-2">
                      Pricing & Inventory
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-gray-700 text-sm font-medium mb-1">
                          Actual Rate <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <span className="text-gray-500">₹</span>
                          </div>
                          <input
                            className="shadow-sm border border-gray-300 rounded-md w-full py-2 pl-8 pr-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            type="number"
                            placeholder="0.00"
                            value={productPrice}
                            onChange={(e) =>
                              setproductPrice(Number(e.target.value))
                            }
                            required
                          />
                        </div>
                      </div>
                      {/* <div>
                        <label className="block text-gray-700 text-sm font-medium mb-1">
                          90% Discount Price{" "}
                          <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <span className="text-gray-500">₹</span>
                          </div>
                          <input
                            className="shadow-sm border border-gray-300 rounded-md w-full py-2 pl-8 pr-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            type="number"
                            placeholder="0.00"
                            value={productPrice}
                            onChange={(e) =>
                              setproductPrice(Number(e.target.value))
                            }
                            required
                          />
                        </div>
                      </div> */}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-gray-700 text-sm font-medium mb-1">
                          Category <span className="text-red-500">*</span>
                        </label>
                        <Dropdown
                          label=""
                          value={category}
                          onChange={setCategory}
                          options={CategoryOptions}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-gray-700 text-sm font-medium mb-1">
                          Product Count <span className="text-red-500">*</span>
                        </label>
                        <input
                          className="shadow-sm border border-gray-300 rounded-md w-full py-2 px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          type="number"
                          placeholder="Enter product count"
                          value={productCount}
                          onChange={(e) =>
                            setProductCount(Number(e.target.value))
                          }
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-gray-700 text-sm font-medium mb-1">
                          Packaging Type <span className="text-red-500">*</span>
                        </label>
                        <input
                          className="shadow-sm border border-gray-300 rounded-md w-full py-2 px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          type="text"
                          placeholder="Enter packaging type"
                          value={packagingType}
                          onChange={(e) => setPackagingType(e.target.value)}
                          required
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer / Action Buttons */}
                <div className="bg-gray-50 px-6 py-4 flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-3 sticky bottom-0 border-t border-gray-200">
                  <button
                    type="button"
                    className="mt-3 sm:mt-0 w-full sm:w-auto inline-flex justify-center items-center rounded-md bg-white px-4 py-2 text-sm font-medium text-gray-700 border border-gray-300 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    onClick={handlecancel}
                  >
                    Cancel
                  </button>
                  <button
                    className="w-full sm:w-auto cursor-pointer  inline-flex justify-center items-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-blue-300 disabled:cursor-not-allowed"
                    type="button"
                    onClick={editId !== null ? handleUpdate : handleCreatePost}
                    disabled={!areAllValuesFilled() || loading}
                  >
                    {loading ? (
                      <>
                        <Loadicon /> Processing...
                      </>
                    ) : (
                      <>
                        {editId !== null ? "Update Product" : "Create Product"}
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
      {/* Model end */}
    </>
  );
};
export default WhosaletproductList;
