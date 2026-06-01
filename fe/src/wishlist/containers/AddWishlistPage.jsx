import React, { useContext, useEffect } from "react";
import * as Layouts from "@/commons/layouts";
import { HeaderContext } from "@/commons/components";
import FormAddWishlist from "../components/FormAddWishlist";

const AddWishlistPage = () => {
  const { setTitle } = useContext(HeaderContext);
  useEffect(() => setTitle("Tambah Wishlist"), [setTitle]);
  return (
    <Layouts.ViewContainerLayout>
      <FormAddWishlist />
    </Layouts.ViewContainerLayout>
  );
};

export default AddWishlistPage;
