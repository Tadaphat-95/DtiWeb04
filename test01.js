//ใช่แบบ ESModule

import {sauXX,scoreXX,sumNumberXX,squareAreaXX} from './my-module02'
import wow from './my-module03'
/* import sqareAreaZZ, {sauZZ,sumNumberZZ } from "./my-module04"; */

console.log(sauXX)
console.log(scoreXX)
// score = 555 error แม้จะเป็น let ก็แก้ไม่ได้
console.log(scoreXX)
console.log(sumNumberXX(10,20))
console.log(squareAreaXX(10,20))
console.log('-----------------')
console.log(wow.sauYY)
console.log(wow.sumNumberYY(10,20))
console.log('-----------------')
