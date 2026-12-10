
import axiosInstance from "../axiosInstance.ts";
import type { Category } from "../../types/category.type.ts";
import type { AdminCreateCategoryInputType } from "../../schemas/admin/category/adminCreateCategorySchema.ts";
import type { AdminEditCategoryInputType } from "../../schemas/admin/category/adminEditCategorySchema.ts";

const fetchCategoryList = async (): Promise<Category[]> => {
    const response = await axiosInstance.get("/admin/category");
    return response.data.data;
};

const fetchCategoryById = async (id: number): Promise<Category> => {
    const response = await axiosInstance.get(`/admin/category/${id}`);
    return response.data.data;
};

const createCategory = async (input: AdminCreateCategoryInputType): Promise<Category> => {
    const response = await axiosInstance.post("/admin/category", input);
    return response.data.data;
};

const updateCategory = async (
    id: number,
    input: AdminEditCategoryInputType,
): Promise<Category> => {
    const response = await axiosInstance.patch(`/admin/category/${id}`, input);
    return response.data.data;
};

const toggleCategoryStatus = async (id: number): Promise<Category> => {
    const response = await axiosInstance.patch(`/admin/category/${id}/toggle`);
    return response.data.data;
};

export default {
    fetchCategoryList,
    fetchCategoryById,
    createCategory,
    updateCategory,
    toggleCategoryStatus,
};
