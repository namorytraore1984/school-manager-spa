import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { NgIf } from '@angular/common';
import { Component, ElementRef, OnDestroy, OnInit, Renderer2, signal, ViewChild } from '@angular/core';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-navigation-bar',
  imports: [],
  templateUrl: './navigation-bar.html',
  styleUrl: './navigation-bar.css'
})
export class NavigationBar implements OnInit, OnDestroy {

  appName = signal("Groupe ALassane Sacko");

  isSideBarOpen = false;
  isDisplayHamburgerMenu = false;

  private breakPointMobileSub!: Subscription;
  private breakPointWebSub!: Subscription;

  constructor(private renderer: Renderer2, private breakPointObserver: BreakpointObserver) {
    this.breakPointMobileSub = this.breakPointObserver.observe(Breakpoints.Handset).subscribe(result => {
      if(result.matches) {
        this.isDisplayHamburgerMenu = true;
      }
    });

    this.breakPointWebSub = this.breakPointObserver.observe(Breakpoints.Web).subscribe(result => {
      if(result.matches) {
        this.isSideBarOpen = false;
        this.isDisplayHamburgerMenu = false;
      }
    });
  }

  ngOnInit(): void {
  }

  toggleSideBar() {
    this.isSideBarOpen = !this.isSideBarOpen;
  }

    ngOnDestroy(): void {
    this.breakPointMobileSub.unsubscribe();
    this.breakPointWebSub.unsubscribe();
  }
}
