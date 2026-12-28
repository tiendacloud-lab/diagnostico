const test = require("node:test");
const assert = require("node:assert/strict");
const { totalConCupon } = require("../api/cobro");

test("sin cupón se paga completo", () => assert.equal(totalConCupon(100, 0), 100));
test("un cupón del 10 % descuenta 10 de cada 100", () => assert.equal(totalConCupon(100, 10), 90));
test("rechaza un porcentaje imposible", () => assert.throws(() => totalConCupon(100, 120)));
test("el descuento no pasa del 50 %", () => assert.equal(totalConCupon(100, 70), 50));
