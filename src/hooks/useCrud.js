import { useEffect, useState } from "react";
import api from "../api/api";
import toast from "react-hot-toast";

export default function useCrud(endpoint) {

    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchData = async () => {

        try {

            setLoading(true);

            const response = await api.get(endpoint);

            setData(response.data);

        } catch (error) {

            toast.error("Failed to fetch data");

        } finally {

            setLoading(false);
        }
    };

    const createItem = async (item) => {

        try {

            await api.post(endpoint, item);

            toast.success("Created successfully");

            fetchData();

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Create failed"
            );
        }
    };

    const updateItem = async (id, item) => {

        try {

            await api.put(
                `${endpoint}/${id}`,
                item
            );

            toast.success("Updated successfully");

            fetchData();

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Update failed"
            );
        }
    };

    const updateStatus = async (id, status) => {

        try {

            await api.patch(
                `${endpoint}/${id}/status`,
                { status }
            );

            toast.success("Status updated");

            fetchData();

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Status update failed"
            );
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    return {
        data,
        loading,
        createItem,
        updateItem,
        updateStatus,
        fetchData,
    };
}