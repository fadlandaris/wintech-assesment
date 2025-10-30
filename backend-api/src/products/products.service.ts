import { Injectable } from "@nestjs/common";
import data from "../products/data/wintechData.json"

@Injectable()
  export class ProductsService {
    private products = data

    findAll(){
      return this.products
    }

    findOne(id: number){
      return this.products.find(product => product.id === id)
    }
  }