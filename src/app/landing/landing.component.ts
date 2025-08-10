import { Component, AfterViewInit, ViewChild, ElementRef, Renderer2 } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.css']
})
export class LandingComponent implements AfterViewInit {
  @ViewChild('bgVideo') bgVideo!: ElementRef<HTMLVideoElement>;

  constructor(private renderer: Renderer2) {}

  ngAfterViewInit() {
    const video = this.bgVideo.nativeElement;
    const elements = document.querySelectorAll('.animate-on-scroll');

    // Forzar autoplay en todos los navegadores
    video.muted = true;
    video.play().catch(err => {
      console.warn('No se pudo iniciar el video automáticamente:', err);
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.renderer.addClass(entry.target, 'show');
          observer.unobserve(entry.target); // Para que no se repita la animación
        }
      });
    }, { threshold: 0.1 });

    elements.forEach(el => observer.observe(el));

  }


  services = [
    { title: 'Desarrollo Web', icon: '💻', desc: 'Aplicaciones web rápidas y escalables.' },
    { title: 'Apps Móviles', icon: '📱', desc: 'Soluciones nativas y multiplataforma.' },
    { title: 'Integraciones API', icon: '🔗', desc: 'Conectamos tus sistemas para automatizar procesos.' },
    { title: 'Consultoría Tech', icon: '🧠', desc: 'Asesoría para optimizar tu tecnología.' }
  ];

  projects = [
    { img: 'https://www.viennaadvantage.com/blog/wp-content/uploads/Finance-Management-ERP-Dashboards-VIENNA-Advantage.jpg', name: 'Sistema ERP' },
    { img: 'https://scoreapps.com/blog/wp-content/uploads/personalizacion-funcion-delivery.png', name: 'App Delivery' },
    { img: 'https://images-wixmp-530a50041672c69d335ba4cf.wixmp.com/templates/image/687fb03ac94e536604ba24182f6d9f49f91a8379d49afc5670d19bcb09f50ddb1656580901533.jpg', name: 'E-commerce' }
  ];
}
