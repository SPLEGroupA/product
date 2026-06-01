
import React, { useEffect, useState, useContext} from 'react'
import { Button, Spinner } from "@/commons/components"
import * as Layouts from '@/commons/layouts';
import { Link } from "react-router";
import { useParams } from "@/commons/hooks/useParams"
import { HeaderContext } from "@/commons/components"
import { useSearchParams } from "react-router";
import FormEditKatalogProduk from '../components/FormEditKatalogProduk'
import getKatalogProdukData from '../services/getKatalogProdukData'

const EditKatalogProdukPage = props => {
  const { id_katalogproduk } = useParams()
  const [isLoading, setIsLoading] = useState({
	editKatalogProduk: false,

  });
  const { setTitle } = useContext(HeaderContext);

  useEffect(() => {
    setTitle("Edit Katalog Produk")
  }, []);


const [katalogProdukData, setKatalogProdukData] = useState()

  useEffect(() => {
    const fetch = async () => {
	  setIsLoading(prev => ({...prev, editKatalogProduk: true}))
      const { data: katalogProdukDataResponse } = await getKatalogProdukData({ id_produk: id_katalogproduk })

	  setKatalogProdukData(katalogProdukDataResponse.data)
	  setIsLoading(prev => ({...prev, editKatalogProduk: false}))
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
		singularName={"Katalog Produk"}
		isLoading={isLoading.editKatalogProduk}
	>
		{katalogProdukData ? 
		(<>
		 <FormEditKatalogProduk
			{...{ 
				katalogProdukData
				}}
		 /> 
		</>)  : (<></>)}
	</Layouts.FormContainerLayout>

	</Layouts.ViewContainerLayout>
  )
}
export default EditKatalogProdukPage

