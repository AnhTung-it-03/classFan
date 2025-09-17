class Fan {
    public static readonly slow :number = 1;
    public static readonly medium :number = 2;
    public static readonly fast:number = 3;

    private speed: number;
    private on: boolean;
    private radius: number;
    private color: string ;

    constructor() {
        this.speed = Fan.slow;
        this.on = false;
        this.radius = 5;
        this.color = "blue"
    }
    // Getter & Setter
    public getSpeed(): number {
        return this.speed;
    }
    public setSpeed(speed: number): void {
        this.speed = speed;
    }

    public isOn(): boolean {
        return this.on;
    }
    public setOn(on: boolean): void {
        this.on = on;
    }

    public getRadius(): number {
        return this.radius;
    }
    public setRadius(radius: number): void {
        this.radius = radius;
    }

    public getColor(): string {
        return this.color;
    }
    public setColor(color: string): void {
        this.color = color;
    }

    public toString(): string {
        if (this.on) {
            return `Fan is on: Speed ${this.speed}, color: ${this.color}, radius: ${this.radius} `;
        }
        else{
            return `Fan is off: color: ${this.color}, radius: ${this.radius} `;
        }
    }
}
const fan1 = new Fan();
console.log(fan1.toString()); //off
fan1.setOn(true);
fan1.setSpeed(Fan.fast);
fan1.setColor("yellow");
fan1.setRadius(10);

console.log(fan1.toString()); //on
