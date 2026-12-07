import AddToCart from "./AddToCart";

interface CartItemProps {
  productId: string;
}

function CartItem({ productId }: CartItemProps) {
  return (
    <div>
      <AddToCart productId={productId} />
    </div>
  );
}

export default CartItem;
