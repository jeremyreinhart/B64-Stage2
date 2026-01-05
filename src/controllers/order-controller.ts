import { Request, Response } from "express";
import { orders, Order } from "../models/order-model";

export const getOrder = (req:Request, res:Response) => {
    res.json(orders)
}


export const addOrder = (req:Request, res:Response) => {
    const {productId,quantity} = req.body

    const newOrder = {
        id: orders.length + 1,
        productId,
        quantity,
    }

    orders.push(newOrder)
    res.status(201).json({
        message:"Add Order Success",
        data: newOrder
    })
}
export const deleteOrder = (req:Request, res:Response) => {
    const id = Number(req.params.id)

    const ordel = orders.findIndex(order => order.id === id)
    if(ordel === -1){
        return res.status(404).json({ message: "Data not found" })
    }

    orders.splice(ordel, 1)

    res.status(200).json({ message: "Delete Success" })
}