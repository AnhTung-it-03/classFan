var Fan = /** @class */ (function () {
    function Fan() {
        this.speed = Fan.slow;
        this.on = false;
        this.radius = 5;
        this.color = "blue";
    }
    // Getter & Setter
    Fan.prototype.getSpeed = function () {
        return this.speed;
    };
    Fan.prototype.setSpeed = function (speed) {
        this.speed = speed;
    };
    Fan.prototype.isOn = function () {
        return this.on;
    };
    Fan.prototype.setOn = function (on) {
        this.on = on;
    };
    Fan.prototype.getRadius = function () {
        return this.radius;
    };
    Fan.prototype.setRadius = function (radius) {
        this.radius = radius;
    };
    Fan.prototype.getColor = function () {
        return this.color;
    };
    Fan.prototype.setColor = function (color) {
        this.color = color;
    };
    Fan.prototype.toString = function () {
        if (this.on) {
            return "Fan is on: Speed ".concat(this.speed, ", color: ").concat(this.color, ", radius: ").concat(this.radius, " ");
        }
        else {
            return "Fan is off: color: ".concat(this.color, ", radius: ").concat(this.radius, " ");
        }
    };
    Fan.slow = 1;
    Fan.medium = 2;
    Fan.fast = 3;
    return Fan;
}());
var fan1 = new Fan();
console.log(fan1.toString()); //off
fan1.setOn(true);
fan1.setSpeed(Fan.fast);
fan1.setColor("yellow");
fan1.setRadius(10);
console.log(fan1.toString()); //on
