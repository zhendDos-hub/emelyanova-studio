const lengths = ["До плеч", "Ниже плеч", "До лопаток", "Ниже лопаток", "До талии"];
const rates = (values: number[]) => values.map((rub, i) => ({
  length: lengths[lengths.length - values.length + i], rub
}));
export const prices = [
  {name:"Кератиновое выпрямление", rates:rates([3500,3800,4500,5000,5500]), source:"keratin"},
  {name:"Ботокс для волос", rates:rates([3300,3500,4000,4500,5500]), source:"botox"},
  {name:"Холодное восстановление", rates:rates([3000,3500,4500]), source:"restoration"},
  {name:"Пилинг + СПА-уход", rates:[{length:"Любая длина",rub:2000}], source:"spa"},
  {name:"Пилинг", rates:[{length:"Любая длина",rub:1000}], source:"spa"},
].map(item => ({...item, possibleSurchargeRub:{
  reason:"Густота волос и сложность работы", min:500,
  max:["botox","keratin"].includes(item.source) ? 1500 : 1000
}}));
