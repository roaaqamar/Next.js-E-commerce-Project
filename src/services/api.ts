
import { ProductsResponse, SingleProductResponse } from "@/types";
import { AddToCartResponse, GetUserCartResponse } from "@/interfaces";




class ApiServices{
    #baseUrl: string = process.env.NEXT_PUBLIC_API_BASE_URL!;
    // constructor(){
    //    this.baseUrl =this.baseUrl?? "";
    // }
   async getAllProducts():Promise<ProductsResponse> {
        return await fetch(
            this.#baseUrl +"api/v1/products" ,{
                next: {
                    revalidate: 60
                },
                cache: "no-store"
            }
        
            ).then(res => res.json());
    }
    async getProductDetails(productId: string ): Promise<SingleProductResponse> {
        return await fetch(
             this.#baseUrl +"api/v1/products/" + productId

        ).then(res => res.json());
    }

    #getHeaders(){
        return{
            "Content-Type": "application/json",
            token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4Yjk2ODg4Y2E0NWFiOWY5MWE3ZDJmZSIsIm5hbWUiOiJZb3Vzc2VmIiwicm9sZSI6InVzZXIiLCJpYXQiOjE3NTY5ODEzODUsImV4cCI6MTc2NDc1NzM4NX0.m3RhVsYzIef3CDuUo04J3VdXmbHnWl67ai1pXpmh9mI'
        }
    }

    async addProductToCart(productId: string): Promise<AddToCartResponse> {
        return await fetch(this.#baseUrl + "api/v1/cart",{
            method: 'post',
            body: JSON.stringify({
                productId
            }),
            headers: this.#getHeaders()
        }).then(res => res.json())
    }

    async getUserCart(): Promise<GetUserCartResponse> {
        return await fetch(this.#baseUrl + "api/v1/cart", {
            headers: this.#getHeaders()
        }).then(res => res.json())
    }
    async removeCartProduct(productId: string): Promise<any> {
         return await fetch(this.#baseUrl + "api/v1/cart/" + productId, {
            headers: this.#getHeaders(),
            method: 'delete'
        }).then(res => res.json())
        
    }

    async clearCart(): Promise<any> {
         return await fetch(this.#baseUrl + "api/v1/cart" , {
            headers: this.#getHeaders(),
            method: 'delete'
        }).then(res => res.json())
        
    }

    async updateCartPtoductCount(productId: string, count: number): Promise<any> {
        return await fetch(this.#baseUrl + "api/v1/cart/" + productId, {
            method: 'put',
            body: JSON.stringify({
                count
            }),
            headers: this.#getHeaders()
        }).then(res => res.json())
        
    }




}
 export const apiServices = new ApiServices()

