
import React, { useEffect, useState, useContext} from 'react'
import { Button, Spinner } from "@/commons/components"
import * as Layouts from '@/commons/layouts';
import { Link } from "react-router";
import { useParams } from "@/commons/hooks/useParams"
import { HeaderContext } from "@/commons/components"
import { useSearchParams } from "react-router";
import ModifiedFormEditKatalogProdukPreOwned from '../components/ModifiedFormEditKatalogProdukPreOwned'
import getKatalogProdukPreOwnedData from '../services/getKatalogProdukPreOwnedData'

const EditKatalogProdukPreOwnedPage = props => {
  const { id_katalogproduk } = useParams()
  const [isLoading, setIsLoading] = useState({
	editKatalogProdukPreOwned: false,

  });
  const { setTitle } = useContext(HeaderContext);

  useEffect(() => {
    setTitle("Edit Produk Pre-Owned")
  }, []);


const [katalogProdukPreOwnedData, setKatalogProdukPreOwnedData] = useState()

  useEffect(() => {
    const fetch = async () => {
	  setIsLoading(prev => ({...prev, editKatalogProdukPreOwned: true}))
      const { data: katalogProdukPreOwnedDataResponse } = await getKatalogProdukPreOwnedData({ id_produk: id_katalogproduk })

	  setKatalogProdukPreOwnedData(katalogProdukPreOwnedDataResponse.data)
	  setIsLoading(prev => ({...prev, editKatalogProdukPreOwned: false}))
    }
	fetch()
  }, [])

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
		isLoading={isLoading.editKatalogProdukPreOwned}
	>
		{katalogProdukPreOwnedData ? 
		(<>
		 <ModifiedFormEditKatalogProdukPreOwned
			{...{ 
				katalogProdukPreOwnedData
				}}
		 /> 
		</>)  : (<></>)}
	</Layouts.FormContainerLayout>

	</Layouts.ViewContainerLayout>
  )
}
export default EditKatalogProdukPreOwnedPage

