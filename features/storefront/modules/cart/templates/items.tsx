import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table"

import Item from "@/features/storefront/modules/cart/components/item"
import SkeletonLineItem from "@/features/storefront/modules/skeletons/components/skeleton-line-item"

interface ItemsTemplateProps {
  items?: any[];
  region?: any;
}

const ItemsTemplate = ({
  items,
  region
}: ItemsTemplateProps) => {
  return (
    <div>
      <div className="pb-3 flex items-center">
        <h1 className="text-[2rem] leading-[2.75rem] font-medium">سبد خرید</h1>
      </div>
      <Table>
        <TableHeader className="border-t-0">
          <TableRow className="text-muted-foreground text-base font-semibold">
            <TableHead className="!ps-0">کالا</TableHead>
            <TableHead></TableHead>
            <TableHead className="hidden sm:table-cell">تعداد</TableHead>
            <TableHead className="hidden sm:table-cell">
              قیمت
            </TableHead>
            <TableHead className="!pe-0 text-end">
              جمع
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items && region
            ? items
                .sort((a, b) => {
                  return a.createdAt > b.createdAt ? -1 : 1
                })
                .map((item) => {
                  return <Item key={item.id} item={item} region={region} />;
                })
            : Array.from(Array(5).keys()).map((i) => {
                return <SkeletonLineItem key={i} />;
              })}
        </TableBody>
      </Table>
    </div>
  );
}

export default ItemsTemplate
