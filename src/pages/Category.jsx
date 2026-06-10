import { Plus } from "lucide-react";
import Dashboard from "../components/Dashboard";
import { useUser } from "../hooks/useUser";
import CategoryList from "../components/Categorylist";
import { useEffect, useState } from "react";
import { API_ENDPOINTS } from "../util/apiEndpoint";
import axiosConfig from "../util/axiosConfig";
import {toast} from "react-hot-toast";
import Modal from "../components/Modal";
import AddCategoryForm from "../components/AddCategoryForm";

const Category=()=>{
    useUser();
    const [loading,setLoading]=useState(false);
    const [categoryData,setCategoryData]=useState([]);
    const [openAddCategoryModal,setOpenAddCategoryModal]=useState(false);
    const [openEditCategoryModal,setOpenEditCategoryModal]=useState(false);
    const [selectedCategory,setSelectedCategory]=useState(null);


    const fetchCategoryDetails=async ()=>{
        if(loading) return;
        setLoading(true);
        try {
            const response=await axiosConfig.get(API_ENDPOINTS.GET_ALL_CATEGORIES)
            if(response.status===200){
                console.log('categories',response.data);
                setCategoryData(response.data);
            }
        } catch (error) {
            console.error('Someting went wrong please try again',error);
            toast.error(error.message);
        }finally{
            setLoading(false);
        }

    }

    useEffect(()=>{
        fetchCategoryDetails();
    },[]);

    const handleAddCategory=async (category)=>{
        console.log("Category",category);
       const {name,type,icon}=category;
       if(!name?.trim()){
        toast.error("Category name is required")
        return;
       }  

       const isDuplicate=categoryData.some((category)=>{
        return category.name.toLowerCase()===name.trim().toLowerCase();
       })

       if(isDuplicate){
        return toast.error("Category Name already exist");
       }

       try {
        const response=await axiosConfig.post(API_ENDPOINTS.ADD_CATEGORY,{name,type,icon});
        if(response.status===201){
            toast.success("Category Addeed Successfully");
            setOpenAddCategoryModal(false);
            fetchCategoryDetails();
        }
       } catch (error) {
        console.log("Error adding category", error);
        toast.error(error.response?.data?.message||"failed to add category"); 
       }
    }


    const handleEditCategory=(categoryToEdit)=>{
        console.log("editing the category ",categoryToEdit)

        setSelectedCategory(categoryToEdit);
        setOpenEditCategoryModal(true);
    }    

    const handleUpdateCategory =async (updatedCategory)=>{
        console.log("updating categories",updatedCategory);

        const {id, name, type, icon} = updatedCategory;

        if (!name.trim()) {
            toast.error( "Category Name is required");
            return;
        }

        if (!id) {
            toast.error( "Category ID is missing for update");
            return;
        }

        try {
                await axiosConfig.put(API_ENDPOINTS.UPDATE_CATEGORY(id),{name,type,icon});
                setOpenEditCategoryModal(false);
                setSelectedCategory(null);
                toast.success("Category updated  successfully");
                fetchCategoryDetails();

            } catch (error) {
                    console.log('error updating the category', error.response?.data?.message||error.message);
                    toast.error(error.response?.data?.message||"Failed to update the category")
                    
        }



    }


    return (
        <div>
           <Dashboard activeMenu="Category">
            
            <div className="my-5 mx-auto">
                {/* add button to add category */}


                <div className="flex justify-between items-center mb-5">
                    
                    <h2 className="text-2xl font-semibold">All Catogories</h2>

                    <button 
                    onClick={()=>setOpenAddCategoryModal(true)}
                    className="add-btn flex items-center gap-1">
                    <Plus size={15}/>
                    Add Category    
                    


                    </button>

                </div>    
                

                {/* category list */}  
                <CategoryList categories={categoryData}  onEditCategory={handleEditCategory}/>


                {/* adding category modal */}
                <Modal
                    title="Add Category"
                    isOpen={openAddCategoryModal}
                    onClose={()=>setOpenAddCategoryModal(false)}
                >
                    <AddCategoryForm
                    onAddCategory={handleAddCategory}
                    /> 
                </Modal>
            
            


                {/* updating category modal*/}

                <Modal
                    isOpen={openEditCategoryModal}
                    onClose={() =>{
                    setOpenEditCategoryModal(false);
                    setSelectedCategory(null);
                    }
                    }
                    isOpen={openEditCategoryModal}
                    title="Update Category"
                >

                <AddCategoryForm
                initialCategoryData={selectedCategory}
                onAddCategory={handleUpdateCategory}
                isEditing={true}
                /> 
                </Modal>

            
            
            </div>




           </Dashboard>
            </div>
    )
}
export default Category;