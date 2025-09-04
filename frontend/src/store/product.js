import { create } from "zustand";

const useProductStore = create((set) => ({
    products: [],
    setProduct: (products) => set({ products }),
    createProduct : async(newProduct) => {
        if(!newProduct.name || !newProduct.price || !newProduct.image){
            return {success : false , message : "please fill in all field"}
        }
        const res = await fetch("/api/products" , {
            method : "POST",
            headers : {
                "Content-Type" : "application/json"
            },
            body : JSON.stringify(newProduct)
        })
        const data = await res.json();
        set((state) => ({
            products : [...state.products , data.product]
        }))
        return {success : true , message : "Product created successfully"}
    },

    fetchProducts : async() => {
        const res = await fetch("/api/products");
        const data = await res.json();
        set({ products: data.products });
    },


    deleteProduct: async(pid) => {
        const res = await fetch(`/api/products/${pid}` , {
            method : "DELETE"
        });
        const data = await res.json();

        if(!data.success) return {success : false , message : data.message}

        set((state) => ({
            products : state.products.filter((product) => product._id !== pid),
          
        }));
          return {success : true , message : data.message}
    },
    updateProduct: async(pid , updatedProduct) => {
        if(!updatedProduct.name || !updatedProduct.price || !updatedProduct.image){
            return {success : false , message : "please fill in all field"}
        }
        const res = await fetch(`/api/products/${pid}` , {
            method : "PUT",
            headers : {
                "Content-Type" : "application/json"
            },
            body : JSON.stringify(updatedProduct)
        });
        const data = await res.json();
        if(!data.success) return {success : false , message : data.message}

        set((state) => ({
            products : state.products.map((product) => product._id === pid ? data.product : product)
        }))
          return {success : true , message : data.message}
    }

}));
export default useProductStore;