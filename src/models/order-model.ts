export interface Order{
    id:number,
    productId:number,
    quantity:number
}

export const orders:Order[]=[
    {id:1,productId:1,quantity:5},
    {id:2,productId:2,quantity:4},
    {id:3,productId:3,quantity:2},
    {id:4,productId:4,quantity:6},
]