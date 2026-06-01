
import React, { useEffect, useState, useContext} from 'react'
import { Button, Spinner } from "@/commons/components"
import * as Layouts from '@/commons/layouts';
import { Link } from "react-router";
import { useParams } from "@/commons/hooks/useParams"
import { HeaderContext } from "@/commons/components"
import { useSearchParams } from "react-router";
import ModifiedFormAddKatalogProdukPreOwned from '../components/ModifiedFormAddKatalogProdukPreOwned'

const AddKatalogProdukPreOwnedPage = props => {
  const [isLoading, setIsLoading] = useState({
	addKatalogProdukPreOwned: false,

  });
  const { setTitle } = useContext(HeaderContext);

  useEffect(() => {
    setTitle("Tambah Produk Pre-Owned")
  }, []);

  return (
	<Layouts.ViewContainerLayout
		buttons={
			<>
			<></>
			</>
		}
	>
<Layouts.FormContainerLayout
		singularName={"Produk Pre-Owned"}
		
	>
		<ModifiedFormAddKatalogProdukPreOwned
			{...props}
		/>
	</Layouts.FormContainerLayout>

	</Layouts.ViewContainerLayout>
  )
}
export default AddKatalogProdukPreOwnedPage

