import { AlertCircle, ShoppingBag } from "../../components/ui/icons";
import { Link } from "react-router-dom";
import Container from "../../components/ui/Container";
import Button from "../../components/ui/Button";

const PaymentFailPage = () => (
  <div className="flex min-h-[70vh] items-center bg-gray-50 py-14">
    <Container size="narrow">
      <div className="rounded-3xl border border-gray-100 bg-white p-7 text-center shadow-sm sm:p-10">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-100 text-red-600">
          <AlertCircle size={44} />
        </div>
        <h1 className="mt-6 text-3xl font-extrabold text-gray-900">Payment Failed</h1>
        <p className="mt-3 text-sm leading-6 text-gray-500">
          Your payment could not be completed. You can return to your orders and try again.
        </p>
        <div className="mt-8 space-y-3">
          <Link to="/orders" className="block">
            <Button fullWidth><ShoppingBag size={18} />Go to My Orders</Button>
          </Link>
          <Link to="/shop" className="inline-block pt-2 text-sm font-semibold text-gray-500 hover:text-brand-700">Continue Shopping</Link>
        </div>
      </div>
    </Container>
  </div>
);

export default PaymentFailPage;
