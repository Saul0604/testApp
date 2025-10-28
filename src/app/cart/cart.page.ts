import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { 
  IonContent, 
  IonHeader, 
  IonTitle, 
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonButton,
  IonIcon,
  IonList,
  IonItem,
  IonThumbnail,
  IonLabel,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  AlertController
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { cartOutline, removeOutline, addOutline, trashOutline } from 'ionicons/icons';
import { Cart, Product } from '../services/cart';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.page.html',
  styleUrls: ['./cart.page.scss'],
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule,
    IonContent, 
    IonHeader, 
    IonTitle, 
    IonToolbar,
    IonButtons,
    IonBackButton,
    IonButton,
    IonIcon,
    IonList,
    IonItem,
    IonThumbnail,
    IonLabel,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent
  ]
})
export class CartPage implements OnInit {
  cartItems: Product[] = [];
  total = 0;

  constructor(
    private cartService: Cart,
    private router: Router,
    private alertController: AlertController
  ) {
    addIcons({ cartOutline, removeOutline, addOutline, trashOutline });
  }

  ngOnInit() {
    this.cartService.cartItems$.subscribe(items => {
      this.cartItems = items;
      this.total = this.cartService.getCartTotal();
    });
  }

  increaseQuantity(item: Product) {
    this.cartService.updateQuantity(item.id, (item.quantity || 1) + 1);
  }

  decreaseQuantity(item: Product) {
    if (item.quantity && item.quantity > 1) {
      this.cartService.updateQuantity(item.id, item.quantity - 1);
    }
  }

  removeFromCart(item: Product) {
    this.cartService.removeFromCart(item.id);
  }

  async clearCart() {
    const alert = await this.alertController.create({
      header: 'Confirmar',
      message: '¿Estás seguro de que quieres vaciar el carrito?',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Sí, vaciar',
          handler: () => {
            this.cartService.clearCart();
          }
        }
      ]
    });

    await alert.present();
  }

  async checkout() {
    const alert = await this.alertController.create({
      header: 'Compra Exitosa',
      message: `Tu pedido por ${this.total.toFixed(2)} ha sido procesado.`,
      buttons: [
        {
          text: 'OK',
          handler: () => {
            this.cartService.clearCart();
            this.router.navigate(['/home']);
          }
        }
      ]
    });

    await alert.present();
  }

  goToProducts() {
    this.router.navigate(['/products']);
  }
}
