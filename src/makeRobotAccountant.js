'use strict';

function makeRobotAccountant() {
  let callsCount = 0;

  return function getSum(a) {
    return function sumWith(b) {
      callsCount += 1;

      if (callsCount > 3 && callsCount % 2 === 0) {
        return 'Bzzz... Error!';
      }

      return a + b;
    };
  };
}

module.exports = makeRobotAccountant;
