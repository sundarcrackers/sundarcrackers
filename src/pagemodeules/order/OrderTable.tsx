/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState, useEffect, useRef, useMemo } from "react";
import BusinessDetails from "@/components/business_details/BusinessDetails";
import Header from "@/components/Header/Header";
import printJS from "print-js";
import Image from "next/image";

interface Product {
  id: string;
  productname: string;
  price: number;
  quantity: number;
  cases: number;
  productCount: number; // Items per case
  category: string;
}

interface Order {
  id: string;
  date: string;
  name: string;
  address: string;
  city: string;
  mobileNumber: string;
  packageCharge: number;
  discount: number;
  totalPrice: number;
  orderList: Product[];
  orderStatus: string;
  representative: string;
}

interface CityStats {
  totalOrders: number;
  totalRevenue: number;
  averageOrderValue: number;
  statusBreakdown: { [status: string]: number };
}

const OrdersTable: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingOrder, setEditingOrder] = useState<Order | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const componentRef = useRef<HTMLDivElement>(null);
  const [packageChargePercent, setPackageChargePercent] = useState(0);
  const [discountPercent, setDiscountPercent] = useState(0);

  // Filter states
  const [selectedCity, setSelectedCity] = useState<string>("all");
  const [showCityStats, setShowCityStats] = useState(false);
  const [selectedRepresentative, setSelectedRepresentative] =
    useState<string>("all");
  const [showRepStats, setShowRepStats] = useState(false);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/sendSheet");
      const data = await response.json();

      if (response.ok && data.status === "success" && data.orders) {
        const formattedOrders = data.orders.map((order: any) => ({
          ...order,
          status: order.orderStatus || "Pending",
          packageCharge: order.packageCharge || 0,
          discount: order.discount || 0,
          orderList: Array.isArray(order.orderList)
            ? order.orderList.map((product: any) => ({
                ...product,
                quantity: product.quantity || 500,
                productCount: product.quantity || 500,
                cases: product.cases || 1,
              }))
            : [],
        }));

        setOrders(formattedOrders);
      } else {
        setMessage(
          `Failed to fetch orders: ${data.message || "Unknown error"}`
        );
      }
    } catch (error) {
      setMessage("Failed to fetch orders. Please try again.");
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };

  const uniqueRepresentatives = useMemo(() => {
    const reps = [
      ...new Set(orders.map((order) => order.representative)),
    ].filter(Boolean);
    return reps.sort();
  }, [orders]);
  // Get unique cities from orders
  const uniqueCities = useMemo(() => {
    const cities = [...new Set(orders.map((order) => order.city))].filter(
      Boolean
    );
    return cities.sort();
  }, [orders]);

  // Calculate representative statistics
  const repStats = useMemo(() => {
    const stats: {
      [rep: string]: { totalOrders: number; totalRevenue: number };
    } = {};

    orders.forEach((order) => {
      const rep = order.representative || "Unknown";
      if (!stats[rep]) {
        stats[rep] = {
          totalOrders: 0,
          totalRevenue: 0,
        };
      }
      stats[rep].totalOrders += 1;
      stats[rep].totalRevenue += order.totalPrice;
    });

    return stats;
  }, [orders]);
  // Filter orders by selected city AND representative
  const filteredOrders = useMemo(() => {
    let result = orders;
    if (selectedCity !== "all") {
      result = result.filter((order) => order.city === selectedCity);
    }
    if (selectedRepresentative !== "all") {
      result = result.filter(
        (order) => order.representative === selectedRepresentative
      );
    }
    return result;
  }, [orders, selectedCity, selectedRepresentative]);

  // Calculate city statistics
  const cityStats = useMemo(() => {
    const stats: { [city: string]: CityStats } = {};

    orders.forEach((order) => {
      const city = order.city || "Unknown";
      if (!stats[city]) {
        stats[city] = {
          totalOrders: 0,
          totalRevenue: 0,
          averageOrderValue: 0,
          statusBreakdown: {},
        };
      }

      stats[city].totalOrders += 1;
      stats[city].totalRevenue += order.totalPrice;

      const status = order.orderStatus || "Pending";
      stats[city].statusBreakdown[status] =
        (stats[city].statusBreakdown[status] || 0) + 1;
    });

    // Calculate average order value
    Object.keys(stats).forEach((city) => {
      stats[city].averageOrderValue =
        stats[city].totalRevenue / stats[city].totalOrders;
    });

    return stats;
  }, [orders]);

  // Overall statistics for filtered orders
  const filteredStats = useMemo(() => {
    const totalOrders = filteredOrders.length;
    const totalRevenue = filteredOrders.reduce(
      (sum, order) => sum + order.totalPrice,
      0
    );
    const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

    const statusBreakdown: { [status: string]: number } = {};
    filteredOrders.forEach((order) => {
      const status = order.orderStatus || "Pending";
      statusBreakdown[status] = (statusBreakdown[status] || 0) + 1;
    });

    return {
      totalOrders,
      totalRevenue,
      averageOrderValue,
      statusBreakdown,
    };
  }, [filteredOrders]);

  // Helper function to calculate total with amounts
  const calculateOrderTotal = (
    orderList: Product[],
    packageChargeAmount: number,
    discountAmount: number
  ) => {
    const subtotal = orderList.reduce(
      (sum, product) => sum + product.price * product.quantity,
      0
    );

    const finalTotal = subtotal + packageChargeAmount - discountAmount;

    return {
      subtotal,
      packageChargeAmount,
      discountAmount,
      finalTotal,
    };
  };

  const handlePreview = (order: Order) => {
    // Clone and update productCount
    const updatedOrderList = order.orderList.map((item) => ({
      ...item,
      productCount:
        item.cases > 0 ? item.quantity / item.cases : item.productCount,
    }));

    // Update the order with modified orderList
    const updatedOrder = {
      ...order,
      orderList: updatedOrderList,
    };
    setSelectedOrder(updatedOrder);

    setShowPreview(true);
  };

  const handleEdit = (order: Order) => {
    // Clone and update productCount
    const updatedOrderList = order.orderList.map((item) => ({
      ...item,
      productCount:
        item.cases > 0 ? item.quantity / item.cases : item.productCount,
    }));

    // Calculate subtotal for percentage calculations
    const subtotal = updatedOrderList.reduce(
      (sum, product) => sum + product.price * product.quantity,
      0
    );

    // Calculate percentages from existing amounts and set local state
    const calculatedPackageChargePercent =
      subtotal > 0 ? ((order.packageCharge || 0) / subtotal) * 100 : 0;
    const calculatedDiscountPercent =
      subtotal > 0 ? ((order.discount || 0) / subtotal) * 100 : 0;

    setPackageChargePercent(calculatedPackageChargePercent);
    setDiscountPercent(calculatedDiscountPercent);

    // Update the order with modified orderList
    const updatedOrder = {
      ...order,
      orderList: updatedOrderList,
      packageCharge: order.packageCharge || 0,
      discount: order.discount || 0,
    };

    setEditingOrder(updatedOrder);
    setShowEditModal(true);
  };

  const handleEditInputChange = (
    field: keyof Order,
    value: string | number
  ) => {
    if (!editingOrder) return;

    const updatedOrder = {
      ...editingOrder,
      [field]: value,
    };

    // Recalculate total if package charge or discount amount changes
    if (field === "packageCharge" || field === "discount") {
      const { finalTotal } = calculateOrderTotal(
        updatedOrder.orderList,
        field === "packageCharge" ? Number(value) : updatedOrder.packageCharge,
        field === "discount" ? Number(value) : updatedOrder.discount
      );
      updatedOrder.totalPrice = finalTotal;
    }

    setEditingOrder(updatedOrder);
  };

  const handleProductChange = (
    index: number,
    field: keyof Product,
    value: string | number
  ) => {
    if (!editingOrder) return;

    const updatedOrderList = [...editingOrder.orderList];
    const product = updatedOrderList[index];

    // Calculate new quantity when cases or items per case changes
    if (field === "cases" || field === "productCount") {
      const cases = field === "cases" ? Number(value) : product.cases;
      const productCount =
        field === "productCount" ? Number(value) : product.productCount;

      updatedOrderList[index] = {
        ...product,
        [field]: Number(value),
        quantity: cases * productCount,
      };
    } else {
      updatedOrderList[index] = {
        ...product,
        [field]: value,
      };
    }

    // Recalculate amounts based on current percentages
    const newSubtotal = updatedOrderList.reduce(
      (sum, prod) => sum + prod.price * prod.quantity,
      0
    );

    const packageChargeAmount = (newSubtotal * packageChargePercent) / 100;
    const discountAmount = (newSubtotal * discountPercent) / 100;

    const finalTotal = newSubtotal + packageChargeAmount - discountAmount;

    setEditingOrder({
      ...editingOrder,
      orderList: updatedOrderList,
      packageCharge: packageChargeAmount,
      discount: discountAmount,
      totalPrice: finalTotal,
    });
  };

  const handleAddProduct = () => {
    if (!editingOrder) return;

    const updatedOrderList = [
      ...editingOrder.orderList,
      {
        id: `prod-${Date.now()}`,
        productname: "",
        price: 0,
        quantity: 1,
        cases: 1,
        productCount: 1,
        category: "",
      },
    ];

    // Recalculate total
    const { finalTotal } = calculateOrderTotal(
      updatedOrderList,
      editingOrder.packageCharge,
      editingOrder.discount
    );

    setEditingOrder({
      ...editingOrder,
      orderList: updatedOrderList,
      totalPrice: finalTotal,
    });
  };

  const handleRemoveProduct = (index: number) => {
    if (!editingOrder) return;

    const updatedOrderList = [...editingOrder.orderList];
    updatedOrderList.splice(index, 1);

    // Recalculate total
    const { finalTotal } = calculateOrderTotal(
      updatedOrderList,
      editingOrder.packageCharge,
      editingOrder.discount
    );

    setEditingOrder({
      ...editingOrder,
      orderList: updatedOrderList,
      totalPrice: finalTotal,
    });
  };

  const handleSaveOrder = async () => {
    if (!editingOrder || !editingOrder.id) {
      setMessage("No order selected or order ID missing");
      return;
    }

    setIsUpdating(true);
    setMessage(""); // Clear previous messages

    try {
      // Prepare the order data with calculated total
      const { id, ...orderData } = editingOrder;

      const response = await fetch("/api/sendSheet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: String(editingOrder.id),
          ...orderData,
        }),
      });

      const data = await response.json();
      console.log("data", data);
      if (response.ok && data.status === "success") {
        setMessage("Order updated successfully!");
        setShowEditModal(false);
        setEditingOrder(null);
        await fetchOrders(); // Refresh the orders list
      } else {
        setMessage(
          `Failed to update order: ${
            data.message || data.error || "Unknown error"
          }`
        );
      }
    } catch (error) {
      setMessage(
        "Failed to update order. Please check your connection and try again."
      );
    } finally {
      setIsUpdating(false);
    }
  };

  // Solution 4: Advanced solution with manual page break control
  const handlePrint = () => {
    printJS({
      printable: "print-area",
      type: "html",
      targetStyles: ["*"],
      header: null,
      showModal: false,
      style: `
      @page {
        margin: 0;
        size: A4 portrait;
      }
      
      @media print {
        * {
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
          box-sizing: border-box;
        }
        
        body {
          margin: 0 !important;
          padding: 0 !important;
          width: 100% !important;
          font-family: system-ui, -apple-system, sans-serif;
        }
        
        /* Hide modal overlay and ensure clean print */
        .fixed, .absolute {
          position: static !important;
        }
        
        /* Remove modal styling for print */
        .bg-black, .bg-opacity-75, .inset-0 {
          background: none !important;
          position: static !important;
        }
        
        /* Main print container */
        #print-area {
          width: 100% !important;
          max-width: none !important;
          margin: 0 !important;
          padding: 0 !important;
          background: white !important;
          box-shadow: none !important;
          border: none !important;
          border-radius: 0 !important;
          overflow: visible !important;
          max-height: none !important;
        }
        
        /* Header section - prevent breaks */
        .flex.justify-between.items-start {
          page-break-inside: avoid;
          break-inside: avoid;
          margin-bottom: 15px;
        }
        
        /* Customer info section */
        .p-6.bg-gray-50 {
          page-break-inside: avoid;
          break-inside: avoid;
          background: #f9fafb !important;
          padding: 15px !important;
          margin: 10px 0;
        }
        
        .grid.grid-cols-1.md\\:grid-cols-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
        }
        
        /* Table styling */
        table {
          width: 100% !important;
          border-collapse: collapse !important;
          margin: 15px 0 !important;
          page-break-inside: auto;
          font-size: 11px !important;
        }
        
        thead {
          display: table-header-group;
        }
        
        tbody {
          display: table-row-group;
        }
        
        th, td {
          border: 1px solid #d1d5db !important;
          padding: 6px 8px !important;
          text-align: left;
          word-wrap: break-word;
          font-size: 11px !important;
        }
        
        th {
          background: #374151 !important;
          color: white !important;
          font-weight: bold;
        }
        
        /* Prevent table rows from breaking across pages */
        tr {
          page-break-inside: avoid;
          break-inside: avoid;
        }
        
        /* Alternating row colors */
        tbody tr:nth-child(even) {
          background: #f9fafb !important;
        }
        
        tbody tr:nth-child(odd) {
          background: white !important;
        }
        
        /* Total section - keep together */
        .px-6.pb-6 {
          page-break-inside: avoid !important;
          break-inside: avoid !important;
          padding: 15px !important;
          margin-top: 10px;
        }
        
        /* Individual total rows */
        .flex.justify-between {
          display: flex;
          justify-content: space-between;
          padding: 4px 0;
          page-break-inside: avoid;
        }
        
        /* Final total row */
        .text-xl.font-bold.border-t {
          page-break-inside: avoid !important;
          break-inside: avoid !important;
          border-top: 2px solid #d1d5db !important;
          padding-top: 8px !important;
          margin-top: 8px !important;
          font-size: 16px !important;
        }
        
        /* Footer section */
        .bg-gray-50.p-6.border-t {
          page-break-inside: avoid !important;
          break-inside: avoid !important;
          background: #f9fafb !important;
          padding: 15px !important;
          border-top: 1px solid #d1d5db !important;
          text-align: center;
        }
        
        /* Hide action buttons */
        .bg-gray-50.border-t.border-gray-200.p-6.rounded-b-xl,
        .flex.flex-wrap.justify-end.gap-3.p-4.border-t {
          display: none !important;
        }
        
        /* Remove any watermarks or overlays */
        img[alt*="Logo"] {
          display: none !important;
        }
        
        /* Ensure proper spacing */
        .mt-4 { margin-top: 12px !important; }
        .mb-2 { margin-bottom: 6px !important; }
        .p-3 { padding: 6px 8px !important; }
        .p-4 { padding: 10px !important; }
        .p-6 { padding: 15px !important; }
        
        /* Text sizing for print */
        .text-lg { font-size: 14px !important; }
        .text-xl { font-size: 16px !important; }
        .text-sm { font-size: 10px !important; }
        
        /* Prevent orphaned content */
        p, div {
          orphans: 2;
          widows: 2;
        }
        
        /* Force content to fit properly */
        .max-w-4xl {
          max-width: none !important;
        }
        
        .rounded-xl, .rounded-lg {
          border-radius: 0 !important;
        }
        
        .shadow-2xl, .shadow-sm {
          box-shadow: none !important;
        }
      }
    `,
    });
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "N/A";
    try {
      return new Date(dateString).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    } catch (e) {
      return dateString;
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 2,
    }).format(amount);
  };

  return (
    <div>
      <Header />

      <div className="p-6 bg-white rounded-lg shadow-md">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Orders Management</h1>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowCityStats(!showCityStats)}
              className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 transition-colors"
            >
              {showCityStats ? "Hide Stats" : "Show City Stats"}
            </button>
            <button
              onClick={() => setShowRepStats(!showRepStats)}
              className="px-4 py-2 bg-indigo-500 text-white rounded hover:bg-indigo-600 transition-colors"
            >
              {showRepStats ? "Hide Rep Stats" : "Show Rep Stats"}
            </button>
          </div>
        </div>
      </div>

      {/* City Filter and Statistics */}
      <div className="mb-6 space-y-4">
        {/* City Filter */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-700">
              Filter by City:
            </label>
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Cities ({orders.length})</option>
              {uniqueCities.map((city) => (
                <option key={city} value={city}>
                  {city} ({orders.filter((order) => order.city === city).length}
                  )
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-700">
              Filter by Rep:
            </label>
            <select
              value={selectedRepresentative}
              onChange={(e) => setSelectedRepresentative(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Reps ({orders.length})</option>
              {uniqueRepresentatives.map((rep) => (
                <option key={rep} value={rep}>
                  {rep} (
                  {
                    orders.filter((order) => order.representative === rep)
                      .length
                  }
                  )
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Quick Stats for Current Filter */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <div className="text-blue-600 text-sm font-medium">
              Total Orders
            </div>
            <div className="text-2xl font-bold text-blue-900">
              {filteredStats.totalOrders}
            </div>
          </div>
          <div className="bg-green-50 p-4 rounded-lg border border-green-200">
            <div className="text-green-600 text-sm font-medium">
              Total Revenue
            </div>
            <div className="text-2xl font-bold text-green-900">
              {formatCurrency(filteredStats.totalRevenue)}
            </div>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
            <div className="text-purple-600 text-sm font-medium">
              Avg Order Value
            </div>
            <div className="text-2xl font-bold text-purple-900">
              {formatCurrency(filteredStats.averageOrderValue)}
            </div>
          </div>
          <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
            <div className="text-orange-600 text-sm font-medium">
              Status Breakdown
            </div>
            <div className="text-sm text-orange-900">
              {Object.entries(filteredStats.statusBreakdown).map(
                ([status, count]) => (
                  <div key={status} className="flex justify-between">
                    <span>{status}:</span>
                    <span className="font-semibold">{count}</span>
                  </div>
                )
              )}
            </div>
          </div>
        </div>

        {/* Detailed City Statistics */}
        {showCityStats && (
          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold mb-4">City-wise Analytics</h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse bg-white rounded-lg shadow-sm">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="p-3 text-left border font-semibold">City</th>
                    <th className="p-3 text-center border font-semibold">
                      Orders
                    </th>
                    <th className="p-3 text-right border font-semibold">
                      Revenue
                    </th>
                    <th className="p-3 text-right border font-semibold">
                      Avg Order
                    </th>
                    <th className="p-3 text-center border font-semibold">
                      Pending
                    </th>
                    <th className="p-3 text-center border font-semibold">
                      Processing
                    </th>
                    <th className="p-3 text-center border font-semibold">
                      Completed
                    </th>
                    <th className="p-3 text-center border font-semibold">
                      Cancelled
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(cityStats)
                    .sort(([, a], [, b]) => b.totalRevenue - a.totalRevenue)
                    .map(([city, stats]) => (
                      <tr key={city} className="hover:bg-gray-50">
                        <td className="p-3 border font-medium">{city}</td>
                        <td className="p-3 border text-center">
                          {stats.totalOrders}
                        </td>
                        <td className="p-3 border text-right">
                          {formatCurrency(stats.totalRevenue)}
                        </td>
                        <td className="p-3 border text-right">
                          {formatCurrency(stats.averageOrderValue)}
                        </td>
                        <td className="p-3 border text-center">
                          <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs">
                            {stats.statusBreakdown["Pending"] || 0}
                          </span>
                        </td>
                        <td className="p-3 border text-center">
                          <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
                            {stats.statusBreakdown["Processing"] || 0}
                          </span>
                        </td>
                        <td className="p-3 border text-center">
                          <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">
                            {stats.statusBreakdown["Completed"] || 0}
                          </span>
                        </td>
                        <td className="p-3 border text-center">
                          <span className="px-2 py-1 bg-red-100 text-red-800 rounded-full text-xs">
                            {stats.statusBreakdown["Cancelled"] || 0}
                          </span>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
        {/* NEW: Representative Statistics */}
        {showRepStats && (
          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold mb-4">
              Representative-wise Analytics
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse bg-white rounded-lg shadow-sm">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="p-3 text-left border font-semibold">
                      Representative
                    </th>
                    <th className="p-3 text-center border font-semibold">
                      Orders
                    </th>
                    <th className="p-3 text-right border font-semibold">
                      Total Revenue
                    </th>
                    <th className="p-3 text-right border font-semibold">
                      Avg Order Value
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(repStats)
                    .sort(([, a], [, b]) => b.totalRevenue - a.totalRevenue)
                    .map(([rep, stats]) => (
                      <tr key={rep} className="hover:bg-gray-50">
                        <td className="p-3 border font-medium">{rep}</td>
                        <td className="p-3 border text-center">
                          {stats.totalOrders}
                        </td>
                        <td className="p-3 border text-right">
                          {formatCurrency(stats.totalRevenue)}
                        </td>
                        <td className="p-3 border text-right">
                          {formatCurrency(
                            stats.totalRevenue / stats.totalOrders
                          )}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {message && (
        <div
          className={`p-4 mb-4 rounded-md ${
            message.includes("success")
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {message}
        </div>
      )}

      {loading && <p className="text-gray-500">Loading orders...</p>}

      {!loading && filteredOrders.length === 0 ? (
        <div className="p-4 text-center text-gray-500 border rounded">
          {selectedCity === "all"
            ? "No orders found"
            : `No orders found for ${selectedCity}`}
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-2 text-left border">Order ID</th>
                <th className="p-2 text-left border">Customer</th>
                <th className="p-2 text-left border">Contact</th>
                <th className="p-2 text-left border">City</th>
                <th className="p-2 text-left border">Total Amount</th>
                <th className="p-2 text-left border">Date</th>
                <th className="p-2 text-left border">Status</th>
                <th className="p-2 text-center border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {[...filteredOrders].reverse().map((order) => (
                <tr key={order.id}>
                  <td className="p-2 border">{order.id}</td>
                  <td className="p-2 border">{order.name}</td>
                  <td className="p-2 border">{order.mobileNumber}</td>
                  <td className="p-2 border">
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                      {order.city}
                    </span>
                  </td>
                  <td className="p-2 border">₹{order.totalPrice.toFixed(2)}</td>
                  <td className="p-2 border">{formatDate(order.date)}</td>
                  <td className="p-2 border">
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${
                        order.orderStatus === "Completed"
                          ? "bg-green-100 text-green-800"
                          : order.orderStatus === "Processing"
                          ? "bg-blue-100 text-blue-800"
                          : order.orderStatus === "Cancelled"
                          ? "bg-red-100 text-red-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {order.orderStatus || "Pending"}
                    </span>
                  </td>
                  <td className="p-2 text-center border">
                    <div className="flex justify-center space-x-2">
                      <button
                        onClick={() => handlePreview(order)}
                        className="px-3 py-1 text-white bg-blue-500 rounded hover:bg-blue-600"
                      >
                        Preview
                      </button>
                      <button
                        onClick={() => handleEdit(order)}
                        className="px-3 py-1 text-white bg-green-500 rounded hover:bg-green-600"
                      >
                        Edit
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Edit Order Modal */}
      {showEditModal && editingOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg max-w-6xl max-h-[90vh] overflow-auto">
            <h2 className="text-2xl font-bold mb-4">
              Edit Order #{editingOrder.id}
            </h2>

            {/* Customer Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Customer Name
                </label>
                <input
                  type="text"
                  value={editingOrder.name}
                  onChange={(e) =>
                    handleEditInputChange("name", e.target.value)
                  }
                  className="w-full p-2 border border-gray-300 rounded-md"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Mobile Number
                </label>
                <input
                  type="text"
                  value={editingOrder.mobileNumber}
                  onChange={(e) =>
                    handleEditInputChange("mobileNumber", e.target.value)
                  }
                  className="w-full p-2 border border-gray-300 rounded-md"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  City
                </label>
                <input
                  type="text"
                  value={editingOrder.city}
                  onChange={(e) =>
                    handleEditInputChange("city", e.target.value)
                  }
                  className="w-full p-2 border border-gray-300 rounded-md"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Address
                </label>
                <textarea
                  value={editingOrder.address}
                  onChange={(e) =>
                    handleEditInputChange("address", e.target.value)
                  }
                  className="w-full p-2 border border-gray-300 rounded-md"
                  rows={3}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Order Status
                </label>
                <select
                  value={editingOrder.orderStatus}
                  onChange={(e) =>
                    handleEditInputChange("orderStatus", e.target.value)
                  }
                  className="w-full p-2 border border-gray-300 rounded-md"
                >
                  <option value="Pending">Pending</option>
                  <option value="Processing">Processing</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Package Charge (%)
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="100"
                  value={packageChargePercent}
                  onChange={(e) => {
                    const percent = parseFloat(e.target.value) || 0;
                    setPackageChargePercent(percent);

                    const subtotal = editingOrder.orderList.reduce(
                      (sum, product) => sum + product.price * product.quantity,
                      0
                    );
                    const packageChargeAmount = (subtotal * percent) / 100;

                    handleEditInputChange("packageCharge", packageChargeAmount);
                  }}
                  className="w-full p-2 border border-gray-300 rounded-md"
                />
                <div className="text-xs text-gray-500 mt-1">
                  Amount: ₹{editingOrder.packageCharge.toFixed(2)}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Discount (%)
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="100"
                  value={discountPercent}
                  onChange={(e) => {
                    const percent = parseFloat(e.target.value) || 0;
                    setDiscountPercent(percent);

                    const subtotal = editingOrder.orderList.reduce(
                      (sum, product) => sum + product.price * product.quantity,
                      0
                    );
                    const discountAmount = (subtotal * percent) / 100;

                    handleEditInputChange("discount", discountAmount);
                  }}
                  className="w-full p-2 border border-gray-300 rounded-md"
                />
                <div className="text-xs text-gray-500 mt-1">
                  Amount: ₹{editingOrder.discount.toFixed(2)}
                </div>
              </div>
            </div>

            {/* Order Items */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-lg font-semibold">Order Items</h3>
                <button
                  onClick={handleAddProduct}
                  className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                >
                  Add Product
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-gray-300">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="p-2 text-left border">Product Name</th>
                      <th className="p-2 text-left border">Cases</th>
                      <th className="p-2 text-left border">Items/Case</th>
                      <th className="p-2 text-left border">Total Qty</th>
                      <th className="p-2 text-left border">Price</th>
                      <th className="p-2 text-left border">Total</th>
                      <th className="p-2 text-left border">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {editingOrder.orderList.map((product, index) => (
                      <tr key={index}>
                        <td className="p-2 border">
                          <input
                            type="text"
                            value={product.productname}
                            onChange={(e) =>
                              handleProductChange(
                                index,
                                "productname",
                                e.target.value
                              )
                            }
                            className="w-full p-1 border border-gray-300 rounded"
                          />
                        </td>
                        <td className="p-2 border">
                          <input
                            type="number"
                            min="1"
                            value={product.cases}
                            onChange={(e) =>
                              handleProductChange(
                                index,
                                "cases",
                                parseInt(e.target.value) || 1
                              )
                            }
                            className="w-full p-1 border border-gray-300 rounded"
                          />
                        </td>
                        <td className="p-2 border">
                          <input
                            type="number"
                            min="1"
                            value={product.productCount}
                            onChange={(e) =>
                              handleProductChange(
                                index,
                                "productCount",
                                parseInt(e.target.value) || 500
                              )
                            }
                            className="w-full p-1 border border-gray-300 rounded"
                          />
                        </td>
                        <td className="p-2 border">
                          {product.cases * product.productCount}
                        </td>
                        <td className="p-2 border">
                          <input
                            type="number"
                            step="0.01"
                            value={product.price}
                            onChange={(e) =>
                              handleProductChange(
                                index,
                                "price",
                                parseFloat(e.target.value) || 0
                              )
                            }
                            className="w-full p-1 border border-gray-300 rounded"
                          />
                        </td>
                        <td className="p-2 border">
                          ₹{(product.price * product.quantity).toFixed(2)}
                        </td>
                        <td className="p-2 border">
                          <button
                            onClick={() => handleRemoveProduct(index)}
                            className="text-red-500 hover:text-red-700"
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

            {/* Total Summary with breakdown */}
            <div className="mb-6 p-4 bg-gray-50 rounded">
              {(() => {
                const {
                  subtotal,
                  packageChargeAmount,
                  discountAmount,
                  finalTotal,
                } = calculateOrderTotal(
                  editingOrder.orderList,
                  editingOrder.packageCharge,
                  editingOrder.discount
                );
                const actualSubtotal = editingOrder.orderList.reduce(
                  (sum, product) => sum + product.price * product.quantity,
                  0
                );

                const packageCharge = editingOrder.packageCharge;
                const discount = editingOrder.discount;

                // Calculate percentages safely
                const packageChargePercent = actualSubtotal
                  ? (packageCharge / actualSubtotal) * 100
                  : 0;
                const discountPercent = actualSubtotal
                  ? (discount / actualSubtotal) * 100
                  : 0;

                return (
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Subtotal:</span>
                      <span>₹{subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>
                        Package Charge:
                        <span className="text-gray-500 text-sm">
                          ({packageChargePercent.toFixed(1)}%)
                        </span>
                      </span>
                      <span>₹{packageChargeAmount.toFixed(2)}</span>
                    </div>
                    {editingOrder.discount > 0 && (
                      <div className="flex justify-between text-red-600">
                        <span>
                          Discount
                          <span className="text-gray-500 text-sm">
                            ({discountPercent.toFixed(1)}%)
                          </span>
                          :
                        </span>
                        <span>-₹{discountAmount.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between items-center text-lg font-semibold border-t pt-2">
                      <span>Total Amount:</span>
                      <span>₹{finalTotal.toFixed(2)}</span>
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* Modal Actions */}
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowEditModal(false)}
                className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded transition"
                disabled={isUpdating}
              >
                Cancel
              </button>

              <button
                onClick={handleSaveOrder}
                disabled={isUpdating}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition disabled:opacity-50"
              >
                {isUpdating ? "Updating..." : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Invoice Preview Modal */}
      {showPreview && selectedOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-4xl max-h-[95vh] overflow-auto">
            <div
              ref={componentRef}
              id="print-area"
              // className="border border-gray-200 shadow-sm p-3"
            >
              {/* Header Section */}
              <div className="flex justify-between items-start mt-4">
                <BusinessDetails />
              </div>
              <div className="text-right mr-5">
                <div className="mb-2">
                  <span className="font-semibold">Invoice No:</span>{" "}
                  {selectedOrder.id}
                </div>
                <div>
                  <span className="font-semibold">Date:</span>{" "}
                  {new Date(selectedOrder.date).toLocaleDateString("en-IN")}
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
                        {selectedOrder.name}
                      </div>
                      <div>{selectedOrder.address}</div>
                      <div>{selectedOrder.city}</div>
                      <div className="flex items-center mt-2">
                        <span className="font-medium text-gray-600">
                          Mobile:
                        </span>
                        <span className="ml-2 font-semibold text-pink-600">
                          {selectedOrder.mobileNumber}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                    <h3 className="font-bold text-gray-800 mb-3 text-lg border-b border-gray-200 pb-2">
                      Ship To:
                    </h3>
                    <div className="space-y-1 text-gray-700">
                      <div>{selectedOrder.address}</div>
                      <div>{selectedOrder.city}</div>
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
                      {selectedOrder.orderList.map((item, index) => (
                        <tr
                          key={index}
                          className={`${
                            index % 2 === 0 ? "bg-gray-50" : "bg-white"
                          } hover:bg-blue-50 transition-colors duration-200`}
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
                            ₹{item.price}
                          </td>
                          <td className="border border-gray-300 p-3 text-right font-bold text-blue-600">
                            ₹
                            {(
                              item.price *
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

              {/* Total Section */}
              <div className="px-6 pb-6">
                {/* Calculate actual subtotal (sum of all products) */}
                {(() => {
                  const actualSubtotal = selectedOrder.orderList.reduce(
                    (sum, product) => sum + product.price * product.quantity,
                    0
                  );

                  const packageCharge = selectedOrder.packageCharge;
                  const discount = selectedOrder.discount;

                  // Calculate percentages safely
                  const packageChargePercent = actualSubtotal
                    ? (packageCharge / actualSubtotal) * 100
                    : 0;
                  const discountPercent = actualSubtotal
                    ? (discount / actualSubtotal) * 100
                    : 0;

                  return (
                    <>
                      <div className="flex justify-between py-2">
                        <span>Subtotal:</span>
                        <span>₹{actualSubtotal.toFixed(2)}</span>
                      </div>

                      <div className="flex justify-between py-2">
                        <span>
                          Package Charge{" "}
                          <span className="text-gray-500 text-sm">
                            ({packageChargePercent.toFixed(1)}%)
                          </span>
                        </span>
                        <span>₹{packageCharge.toFixed(2)}</span>
                      </div>

                      {discount > 0 && (
                        <div className="flex justify-between py-2">
                          <span className="font-semibold">
                            Total Before Discount:
                          </span>
                          <span className="font-semibold">
                            ₹{(actualSubtotal + packageCharge).toFixed(2)}
                          </span>
                        </div>
                      )}

                      {discount > 0 && (
                        <div className="flex justify-between py-2 text-red-600">
                          <span>
                            Extra Discount{" "}
                            <span className="text-gray-500 text-sm">
                              ({discountPercent.toFixed(1)}%)
                            </span>
                          </span>
                          <span>-₹{discount.toFixed(2)}</span>
                        </div>
                      )}

                      <div className="flex justify-between py-2 text-xl font-bold border-t border-gray-300 mt-2 pt-2">
                        <span>Total:</span>
                        <span>₹{selectedOrder.totalPrice.toFixed(2)}</span>
                      </div>
                    </>
                  );
                })()}
              </div>

              {/* Footer Section */}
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
                        <div className="text-sm text-gray-600 w-[120%]">
                          Phone: +91 97863 41849 <br />
                        </div>
                      </div>
                    </div>

                    {/* PhonePe Section */}
                    <div className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg border border-purple-200">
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
                        <div className="text-sm text-gray-600 w-[120%]">
                          Phone: +91 97863 41849 <br />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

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
              <div className="flex flex-wrap justify-end gap-3 p-4 border-t">
                <button
                  onClick={() => setShowPreview(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    setEditingOrder(selectedOrder);
                    setShowPreview(false);
                    setShowEditModal(true);
                  }}
                  className="bg-green-600 text-white px-4 py-2 rounded-lg"
                >
                  Edit Order
                </button>
                <button
                  onClick={handlePrint}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                >
                  Print
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrdersTable;
