import { Component } from "@angular/core";
import { ActivatedRoute } from "@angular/router";

    @Component({
        selector:'app-profile',
        // template:'<h1>Custom Component</h1>',
        // styles:'h1{color:green}'
        templateUrl: './profile.component.html',
        styleUrl: './profile.component.css'
})


export class ProfileComponent {
    // Pass Data from one page to another Start
    displayName: string|null = "";
    displaySecondName: string|null = "";
    displaythirdName: string|null = "";

    constructor(private route:ActivatedRoute){}

    ngOnInit(){
        this.displayName = this.route.snapshot.paramMap.get('name');

        this.route.queryParams.subscribe(params => {
            console.log(params);
            this.displaySecondName = params['secondName'];
        })

        this.route.data.subscribe(data => {
            this.displaythirdName = data['thirdName'];
        })
    }

    // Pass Data from one page to another End
}