import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
  quantity?: number;
}

@Injectable({
  providedIn: 'root'
})
export class Cart {
  private cartItems = new BehaviorSubject<Product[]>([]);
  public cartItems$ = this.cartItems.asObservable();

  private products: Product[] = [
    {
      id: 1,
      name: 'Smartphone XYZ',
      price: 599.99,
      description: 'Teléfono inteligente de última generación con cámara de 48MP',
      image: 'https://via.placeholder.com/150/0000FF/FFFFFF?text=Phone'
    },
    {
      id: 2,
      name: 'Laptop Pro',
      price: 1299.99,
      description: 'Laptop potente con 16GB RAM y procesador i7',
      image: 'https://via.placeholder.com/150/FF0000/FFFFFF?text=Laptop'
    },
    {
      id: 3,
      name: 'Auriculares Bluetooth',
      price: 89.99,
      description: 'Auriculares inalámbricos con cancelación de ruido',
      image: 'https://via.placeholder.com/150/00FF00/FFFFFF?text=Headphones'
    },
    {
      id: 4,
      name: 'Tablet Elite',
      price: 449.99,
      description: 'Tablet de 10 pulgadas con pantalla OLED',
      image: 'https://via.placeholder.com/150/FFFF00/000000?text=Tablet'
    },
    {
      id: 5,
      name: 'Smartwatch Pro',
      price: 299.99,
      description: 'Reloj inteligente con monitor de salud',
      image: 'https://via.placeholder.com/150/FF00FF/FFFFFF?text=Watch'
    },
    {
      id: 6,
      name: 'Cámara 4K',
      price: 799.99,
      description: 'Cámara profesional con grabación 4K',
      image: 'https://via.placeholder.com/150/00FFFF/000000?text=Camera'
    }
  ];

  constructor() { }

  getProducts(): Product[] {
    return this.products;
  }

  addToCart(product: Product) {
    const currentCart = this.cartItems.value;
    const existingProduct = currentCart.find(item => item.id === product.id);

    if (existingProduct) {
      existingProduct.quantity = (existingProduct.quantity || 1) + 1;
      this.cartItems.next([...currentCart]);
    } else {
      this.cartItems.next([...currentCart, { ...product, quantity: 1 }]);
    }
  }

  removeFromCart(productId: number) {
    const currentCart = this.cartItems.value.filter(item => item.id !== productId);
    this.cartItems.next(currentCart);
  }

  updateQuantity(productId: number, quantity: number) {
    const currentCart = this.cartItems.value;
    const product = currentCart.find(item => item.id === productId);
    
    if (product) {
      if (quantity <= 0) {
        this.removeFromCart(productId);
      } else {
        product.quantity = quantity;
        this.cartItems.next([...currentCart]);
      }
    }
  }

  getCartTotal(): number {
    return this.cartItems.value.reduce((total, item) => {
      return total + (item.price * (item.quantity || 1));
    }, 0);
  }

  getCartCount(): number {
    return this.cartItems.value.reduce((count, item) => {
      return count + (item.quantity || 1);
    }, 0);
  }

  clearCart() {
    this.cartItems.next([]);
  }
}
