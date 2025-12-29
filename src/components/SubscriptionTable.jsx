import { useEffect, useState } from "react";
import { getSubscriptions, deleteSubscription } from "../services/api";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const SubscriptionTable = () => {
    const [subscriptions, setSubscriptions] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchSubscriptions();
    }, []);

    const fetchSubscriptions = async () => {
        try {
            const res = await getSubscriptions();
            setSubscriptions(res.data);
        } catch (error) {
            console.error("Error fetching subscriptions", error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this subscription?"
        );
        if (!confirmDelete) return;

        try {
            await deleteSubscription(id);  

            setSubscriptions((prev) =>
                prev.filter((sub) => sub.subscription_id !== id)
            );

            toast.success("Subscription deleted successfully");
        } catch (error) {
            console.error("Delete failed", error);
            toast.error("Delete failed");
        }
    };


    if (loading) {
        return <p className="text-center mt-4">Loading...</p>;
    }

    return (
        <>
            <div className="p-6">
                <h2 className="flex justify-center align-center text-2xl font-bold mb-4">Subscriptions</h2>

                <table className="w-full border border-gray-300">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="border p-2">ID</th>
                            <th className="border p-2">Email</th>
                            <th className="border p-2">Plan</th>
                            <th className="border p-2">Start</th>
                            <th className="border p-2">End</th>
                            <th className="border p-2">Status</th>
                            <th className="border p-2">Remaining Days</th>
                            <th className="border p-2">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {subscriptions.map((sub) => (
                            <tr key={sub.subscription_id} className="text-center">
                                <td className="border p-2">{sub.subscription_id}</td>
                                <td className="border p-2">{sub.user_email}</td>
                                <td className="border p-2">{sub.plan_name}</td>
                                <td className="border p-2">{sub.start_date}</td>
                                <td className="border p-2">{sub.end_date}</td>
                                <td className="border p-2">
                                    {sub.remaining_days <= 0 ? "Expired" : "Active"}
                                </td>

                                <td className="border p-2">{sub.remaining_days}</td>
                                <td className="border p-2 space-x-2">
                                    <button
                                        onClick={() => navigate(`/subscriptions/${sub.subscription_id}`)}
                                        className="px-3 py-1 mb-1 bg-blue-500 text-white rounded"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => handleDelete(sub.subscription_id)}
                                        className="px-3 py-1 mb-1 bg-red-500 text-white rounded"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className="flex justify-center align-center mt-4">
                    <button
                        onClick={() => navigate("/subscriptions/new")}
                        className="mb-4 px-4 py-2 bg-green-500 text-white rounded"
                    >
                        Add Subscription
                    </button>
                </div>
            </div>
        </>
    );
};

export default SubscriptionTable;
