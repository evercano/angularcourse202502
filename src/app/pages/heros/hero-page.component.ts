import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'hero-page.component',
  imports:[
    CommonModule
  ],
  templateUrl: './hero-page.component.html',
})
export class HeroPageComponent {

    name = signal("Ironman");
    age = signal(45);
    heroDescription = computed(()=>{
      const description = `${this.name()} - ${this.age()}`;
      return description;
    });

    capitalizedName = computed(()=>{
      return this.name().toUpperCase();
    });

    changeHero(){
      this.name.update((current) => "Spiderman");
      this.age.update((current) => 22);
    }
    resetForm(){
      this.name.set("Ironman");
      this.age.set(45);
    }

    changeAge (){
      this.age.update((current) => 60);
    }
}
