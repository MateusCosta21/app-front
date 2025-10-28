import { addOrSubtractDaysFromDate } from "@/helpers/date";
import type { AttributeListType } from "@/views/ecommerce/attributes/list/components/types";

export const attributeListData: AttributeListType[] = [
  {
    id: 'BR-3922',
    variant: 'Brand',
    value: 'Dyson , H&M, Nike , GoPro , Huawei , Rolex , Zara , Thenorthface',
    option: 'Dropdown',
    date: addOrSubtractDaysFromDate(1)
  },
  {
    id: 'CL-3721',
    variant: 'Color',
    value: 'Black , Blue , Green , Yellow , White',
    option: 'Dropdown',
    date: addOrSubtractDaysFromDate(20)
  },
  {
    id: 'SZ-2291',
    variant: 'Size',
    value: 'XS , S , M , XL , XXL , 3XL',
    option: 'Radio',
    date: addOrSubtractDaysFromDate(100)
  },
  {
    id: 'WG-9212',
    variant: 'Weight',
    value: '500gm , 1kg , 2kg , 3kg , up to 4kg',
    option: 'Radio',
    date: addOrSubtractDaysFromDate(150)
  },
  {
    id: 'PC-1022',
    variant: 'Packaging',
    value: 'Paper Box , Plastic Box , Heard Box , Tin',
    option: 'Dropdown',
    date: addOrSubtractDaysFromDate(200)
  },
  {
    id: 'ML-0022',
    variant: 'Material',
    value: 'Cotton , Polyester , Leather , Chiffon , Denim , Linen , Satin',
    option: 'Dropdown',
    date: addOrSubtractDaysFromDate(300),
    defaultCheck: true
  },
  {
    id: 'MM-9011',
    variant: 'Memory',
    value: '64 , 128 , 250 , 512 , 1TB',
    option: 'Radio',
    date: addOrSubtractDaysFromDate(145),
    defaultCheck: true
  },
  {
    id: 'SZ-2911',
    variant: 'Shoes Size',
    value: '18 to 22 , 38 to 44',
    option: 'Radio',
    date: addOrSubtractDaysFromDate(145)
  },
  {
    id: 'ST-4525',
    variant: 'Style',
    value: 'Classic , Modern , Ethnic , Western',
    option: 'Dropdown',
    date: addOrSubtractDaysFromDate(545),
    defaultCheck: true
  },
];