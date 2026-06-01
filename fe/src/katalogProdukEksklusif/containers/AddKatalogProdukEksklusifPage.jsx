
import React, { useEffect, useState, useContext} from 'react'
import { Button, Spinner } from "@/commons/components"
import * as Layouts from '@/commons/layouts';
import { Link } from "react-router";
import { useParams } from "@/commons/hooks/useParams"
import { HeaderContext } from "@/commons/components"
import { useSearchParams } from "react-router";
import ModifiedFormAddKatalogProdukEksklusif from '../components/ModifiedFormAddKatalogProdukEksklusif'

const AddKatalogProdukEksklusifPage = props => {
  const [isLoading, setIsLoading] = useState({
	addKatalogProdukEksklusif: false,

  });
  const { setTitle } = useContext(HeaderContext);

  useEffect(() => {
    setTitle("Tambah Produk Eksklusif")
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
		singularName={"Produk Eksklusif"}
		
	>
		<ModifiedFormAddKatalogProdukEksklusif
			{...props}
		/>
	</Layouts.FormContainerLayout>

	</Layouts.ViewContainerLayout>
  )
}
export default AddKatalogProdukEksklusifPage

