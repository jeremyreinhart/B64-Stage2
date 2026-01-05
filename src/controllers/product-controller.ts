import { Request, Response } from "express";
import { datas, Product } from "../models/product-model";

export const getProduct = (req:Request, res:Response) => {
    res.json({
        message: "All Data",
        data: datas
    })
}

export const createProduct = (req:Request, res:Response) => {
    const {productName, desc, price} = req.body

    const newProduct = {
        id: datas.length + 1,
        productName,
        desc,
        price,
    }

    datas.push(newProduct)
    res.status(201).json({
        message: "Add Product Success",
        data: newProduct
    })
}

export const updateProduct = (req:Request, res:Response) => {
    const id = Number (req.params.id)
    const {productName, desc, price} = req.body

    const data = datas.find(data => data.id === id)

    if(!data){
        return res.status(404).json({message:"Data not found"})
    }

    data.productName = productName
    data.desc = desc
    data.price = price

    res.status(200).json({
        message: "Update Data Success",
        data,
    })
}

export const deleteProduct = (req:Request, res:Response) => {
    const id = Number(req.params.id)

    const del = datas.findIndex(data => data.id === id)
    if (del === -1){
        return res.status(404).json({message:"Data not found"})
    }

    datas.splice(del, 1)

    res.status(200).json({ message: "Delete Success" })
}