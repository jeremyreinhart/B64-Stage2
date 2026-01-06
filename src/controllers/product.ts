import { Request, Response } from "express"
import {prisma} from "../connection/client" 

export const getProducts = async (req:Request,res:Response) => {
    try {
    const products =  await prisma.product.findMany()
    res.status(200).json({
            message: "Get All product",
            data: products
        })
    } catch (error) {
        res.status(500).json({error:"Failed to fetch data"})
    }
}

export const createProduct = async (req:Request,res:Response) => {
    try {
        const {productName, description, price} = req.body
        const createProduct = await prisma.product.create({
            data: {
                productName,
                description,
                price: parseFloat(price),
            }
        })
        res.status(201).json({
            message: "Create data Success",
            data: createProduct
        })
    } catch (error) {
        res.status(500).json({error:"Failed to create product"})
    }
}


export const updateProduct = async (req:Request,res:Response) => {
    try {
        const id = Number (req.params.id)
        const {productName, description, price} = req.body
        const product = await prisma.product.update({
            where: {
             id,    
        },
        data: {
            productName,
            description,
            price: parseFloat(price),
        }, 
    })
    res.status(201).json({
            message: "Update data Success",
            data: product
    })
    } catch (error) {
        console.error(error)
        res.status(500).json({message: "Failed to update data"})
    }
}

export const deleteProduct = async (req:Request,res:Response) => {
    const id = Number (req.params.id)
    try {
        const deleteProduct = await prisma.product.delete({
        where: {
            id,
        },
    })
    res.status(200).json({
        message: "Data deleted successfully",
        data: deleteProduct
    })
    } catch (error) {
        console.error(error)
        res.status(500).json({message: `Product with id ${id} not found`})
    }
}