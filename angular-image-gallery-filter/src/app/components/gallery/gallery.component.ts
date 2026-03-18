import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // ngFor & ngIf

interface Image {
  url: string;
  category: string;
  title: string;
}

@Component({
  selector: 'app-gallery',
  imports: [CommonModule],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.scss',
})
export class GalleryComponent {
  // Images array of objects
  images: Image[] = [
    { url: 'images/perro1.jpg', category: 'dog', title: 'Dog 1'},
    { url: 'images/perro2.jpg', category: 'dog', title: 'Dog 2'},
    { url: 'images/gato1.webp', category: 'cat', title: 'Cat 1'},
    { url: 'images/gato2.jpg', category: 'cat', title: 'Cat 2'},
    { url: 'images/hamster1.webp', category: 'hamster', title: 'Hamster 1'},
    { url: 'images/hamster2.jpg', category: 'hamster', title: 'Hamster 2'}
  ];

  // Variable storing images
  filteredImages: Image[] = [...this.images];

  // Function to filter images by category
  filterByCategory(category: string) {
    if (category === "all") {
      this.filteredImages = this.images;
    } else {
      this.filteredImages = this.images.filter(img => img.category === category); 
    }
  }
}
