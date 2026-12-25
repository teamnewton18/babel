"use strict";

function make(
  Counter = class {
    #n = 1;
    get() {
      return this.#n;
    }
  },
) {
  return new Counter().get();
}
expect(make()).toBe(1);

function makeClass(
  Counter = class {
    #n = 1;
    #m() {
      return 2;
    }
    static #s = 3;
    get() {
      return this.#n + this.#m() + Counter.#s;
    }
  },
) {
  return Counter;
}

const C1 = makeClass();
const c1 = new C1();
const C2 = makeClass();
const c2 = new C2();
expect(c1.get()).toBe(6);
expect(c2.get()).toBe(6);
expect(() => C2.prototype.get.call(c1)).toThrow(TypeError);

let keyCalls = 0;
const nextKey = () => "k" + ++keyCalls;
const fromArrow = (
  Counter = class {
    static p = 10;
    [nextKey()] = 4;
    #n = 5;
    get() {
      return Counter.p + this.k1 + this.#n;
    }
  },
) => new Counter().get();
expect(fromArrow()).toBe(19);

function fromDestructured({
  Counter = class {
    #n = 7;
    get() {
      return this.#n;
    }
  },
} = {}) {
  return new Counter().get();
}
expect(fromDestructured()).toBe(7);

function fromNestedExtends(
  Sub = class extends (class {
    #n = 11;
    get() {
      return this.#n;
    }
  }) {},
) {
  return new Sub().get();
}
expect(fromNestedExtends()).toBe(11);
