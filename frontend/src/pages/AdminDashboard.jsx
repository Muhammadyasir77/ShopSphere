import { useQuery } from "@tanstack/react-query";
import api from "../services/api";
import { Link } from "react-router-dom";


function AdminDashboard() {

    const {
        data: productsData,
        isLoading: productsLoading,
    } = useQuery({
        queryKey: ["admin-products"],
        queryFn: async () => {
            const response = await api.get("/products");
            return response.data;
        },
    })

    const {
        data: categoriesData,
        isLoading: categoriesLoading,
    } = useQuery({
        queryKey: ["admin-categories"],
        queryFn: async () => {
            const response = await api.get("/categories");
            return response.data;
        },
    });

    const {
        data: ordersData,
        isLoading: ordersLoading,
        isError: ordersError,
    } = useQuery({
        queryKey: ["admin-orders"],
        queryFn: async () => {
            const response = await api.get("/orders");
            return response.data;
        },
    });

    const {
        data: usersData,
        isLoading: usersLoading,
        isError: usersError,
    } = useQuery({
        queryKey: ["admin-users"],
        queryFn: async () => {
            const response = await api.get("/users");
            return response.data;
        },
    });
    const {
        data: analyticsData,
        isLoading: analyticsLoading,
        isError: analyticsError,
    } = useQuery({
        queryKey: ["admin-analytics"],
        queryFn: async () => {
            const response = await api.get("/orders/admin/analytics");
            return response.data;
        },
    });

    const analytics = analyticsData?.data;
    const products = productsData?.data?.products || [];
    const categories = categoriesData?.data || [];
    const totalOrders = ordersData?.data?.pagination?.totalOrders ?? 0;
    const totalUsers = usersData?.data?.totalUsers ?? 0;
    const recentOrders = ordersData?.data?.orders?.slice(0, 5) || [];
    const lowStockProducts = products.filter(
        (product) => product.stock <= 5
    )

    return (
        <div className="flex px-3 py-2 min-h-[80vh] gap-6">

            {/* Main Content */}
            <main className="flex-1 rounded-xl bg-gray-100">

                <h1 className="text-3xl font-bold text-gray-800">
                    Dashboard Overview
                </h1>

                <p className="mt-2 text-gray-600">
                    Welcome to your ShopSphere administration panel.
                </p>

                <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">

                    {/* Products Card */}
                    <div className="rounded-xl bg-white p-6 shadow-sm">
                        <h2 className="text-lg font-semibold text-gray-600">
                            Total Products
                        </h2>

                        <p className="mt-3 text-4xl font-bold text-blue-600">
                            {productsLoading ? "..." : products.length}
                        </p>
                    </div>

                    {/* Categories Card */}
                    <div className="rounded-xl bg-white p-6 shadow-sm">
                        <h2 className="text-lg font-semibold text-gray-600">
                            Total Categories
                        </h2>

                        <p className="mt-3 text-4xl font-bold text-green-600">
                            {categoriesLoading ? "..." : categories.length}
                        </p>
                    </div>

                    {/* Orders Card */}
                    <div className="rounded-xl bg-white p-6 shadow-sm">
                        <h2 className="text-lg font-semibold text-gray-600">
                            Total Orders
                        </h2>

                        <p className="mt-3 text-4xl font-bold text-purple-600">
                            {ordersLoading
                                ? "..."
                                : ordersError
                                    ? "Error"
                                    : totalOrders}
                        </p>
                    </div>

                    <div className="rounded-xl bg-white p-6 shadow-sm">
                        <h2 className="text-lg font-semibold text-gray-600">
                            Pending Orders
                        </h2>

                        <p className="mt-3 text-4xl font-bold text-yellow-600">
                            {analyticsLoading
                                ? "..."
                                : analyticsError
                                    ? "Error"
                                    : analytics?.pendingOrders ?? 0}
                        </p>
                    </div>
                    {/* Users Card */}
                    <div className="rounded-xl bg-white p-6 shadow-sm">
                        <h2 className="text-lg font-semibold text-gray-600">
                            Total Users
                        </h2>

                        <p className="mt-3 text-4xl font-bold text-orange-600">
                            {usersLoading
                                ? "..."
                                : usersError
                                    ? "Error"
                                    : totalUsers}
                        </p>
                    </div>

                    <div className="rounded-xl bg-white p-6 shadow-sm">
                        <h2 className="text-lg font-semibold text-gray-600">
                            Total Revenue
                        </h2>

                        <p className="mt-3 text-4xl font-bold text-emerald-600">
                            {analyticsLoading
                                ? "..."
                                : analyticsError
                                    ? "Error"
                                    : `Rs. ${(analytics?.totalRevenue ?? 0).toLocaleString()}`}
                        </p>
                    </div>

                </div>

                <div className="mt-8 rounded-xl bg-white p-6 shadow-sm">
                    <div className="mb-6 flex items-center justify-between">
                        <h2 className="text-xl font-bold text-gray-800">
                            Recent Orders
                        </h2>

                        <Link
                            to="/admin/orders"
                            className="font-medium text-blue-600 hover:text-blue-800"
                        >
                            View All
                        </Link>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b text-sm text-gray-500">
                                    <th className="px-4 py-3">Order ID</th>
                                    <th className="px-4 py-3">Customer</th>
                                    <th className="px-4 py-3">Total</th>
                                    <th className="px-4 py-3">Status</th>
                                    <th className="px-4 py-3">Date</th>
                                </tr>
                            </thead>

                            <tbody>
                                {recentOrders.length > 0 ? (
                                    recentOrders.map((order) => (
                                        <tr key={order._id} className="border-b last:border-none">
                                            <td className="px-4 py-4 font-medium">
                                                #{order._id.slice(-6)}
                                            </td>

                                            <td className="px-4 py-4">
                                                {order.user?.name || "Unknown"}
                                            </td>

                                            <td className="px-4 py-4">
                                                Rs. {order.totalPrice}
                                            </td>

                                            <td className="px-4 py-4">
                                                <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold capitalize text-blue-700">
                                                    {order.status}
                                                </span>
                                            </td>

                                            <td className="px-4 py-4 text-sm text-gray-500">
                                                {new Date(order.createdAt).toLocaleDateString()}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="5" className="py-8 text-center text-gray-500">
                                            No recent orders found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>


                {/* Best Selling Products */}
                <div className="mt-8 rounded-xl bg-white p-6 shadow-sm">
                    <div className="mb-6 flex items-center justify-between">
                        <h2 className="text-xl font-bold text-gray-800">
                            Best-Selling Products
                        </h2>

                        <Link
                            to="/admin/products"
                            className="font-medium text-blue-600 hover:text-blue-800"
                        >
                            View Products
                        </Link>
                    </div>

                    {analyticsLoading ? (
                        <p className="py-6 text-center text-gray-500">
                            Loading best-selling products...
                        </p>
                    ) : analyticsError ? (
                        <p className="py-6 text-center text-red-500">
                            Failed to load best-selling products.
                        </p>
                    ) : analytics?.bestSellingProducts?.length > 0 ? (
                        <div className="space-y-4">
                            {analytics.bestSellingProducts.map((product, index) => (
                                <div
                                    key={product._id}
                                    className="flex items-center justify-between gap-4 border-b pb-4 last:border-none"
                                >
                                    <div>
                                        <h3 className="font-semibold text-gray-800">
                                            {index + 1}. {product.name}
                                        </h3>

                                        <p className="text-sm text-gray-500">
                                            {product.quantitySold} units sold
                                        </p>
                                    </div>

                                    <p className="font-semibold text-gray-800">
                                        Rs. {product.revenue.toLocaleString()}
                                    </p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="py-6 text-center text-gray-500">
                            No sales data available yet.
                        </p>
                    )}
                </div>


                <div className="mt-8 rounded-xl bg-white p-6 shadow-sm">
                    <div className="mb-6 flex items-center justify-between">
                        <h2 className="text-xl font-bold text-gray-800">
                            Low Stock Products
                        </h2>

                        <Link
                            to="/admin/products"
                            className="font-medium text-blue-600 hover:text-blue-800"
                        >
                            Manage Products
                        </Link>
                    </div>

                    {lowStockProducts.length > 0 ? (
                        <div className="space-y-4">
                            {lowStockProducts.slice(0, 5).map((product) => (
                                <div
                                    key={product._id}
                                    className="flex items-center justify-between border-b pb-4 last:border-none"
                                >
                                    <div>
                                        <h3 className="font-semibold text-gray-800">
                                            {product.name}
                                        </h3>
                                        <p className="text-sm text-gray-500">
                                            Rs. {product.price}
                                        </p>
                                    </div>

                                    <span className="rounded-full bg-red-100 px-3 py-1 text-sm font-semibold text-red-700">
                                        {product.stock === 0
                                            ? "Out of Stock"
                                            : `${product.stock} left`}
                                    </span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="py-6 text-center text-gray-500">
                            All products have sufficient stock.
                        </p>
                    )}
                </div>
            </main>

        </div>
    );
}

export default AdminDashboard;
