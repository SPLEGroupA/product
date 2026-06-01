
import React, { useEffect, useState, useContext} from 'react'
import { Button, Spinner } from "@/commons/components"
import * as Layouts from '@/commons/layouts';
import { Link } from "react-router";
import { useParams } from "@/commons/hooks/useParams"
import { HeaderContext } from "@/commons/components"
import { useSearchParams } from "react-router";
import ModifiedFormEditKatalogProdukEksklusif from '../components/ModifiedFormEditKatalogProdukEksklusif'
import getKatalogProdukEksklusifData from '../services/getKatalogProdukEksklusifData'

const EditKatalogProdukEksklusifPage = props => {
  const { id_katalogproduk } = useParams()
  const [isLoading, setIsLoading] = useState({
	editKatalogProdukEksklusif: false,

  });
  const { setTitle } = useContext(HeaderContext);

  useEffect(() => {
    setTitle("Edit Produk Eksklusif")
  }, []);


const [katalogProdukEksklusifData, setKatalogProdukEksklusifData] = useState()

  useEffect(() => {
    const fetch = async () => {
	  setIsLoading(prev => ({...prev, editKatalogProdukEksklusif: true}))
      const { data: katalogProdukEksklusifDataResponse } = await getKatalogProdukEksklusifData({ id_produk: id_katalogproduk })

	  setKatalogProdukEksklusifData(katalogProdukEksklusifDataResponse.data)
	  setIsLoading(prev => ({...prev, editKatalogProdukEksklusif: false}))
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
		singularName={"Produk Eksklusif"}
		isLoading={isLoading.editKatalogProdukEksklusif}
	>
		{katalogProdukEksklusifData ? 
		(<>
		 <ModifiedFormEditKatalogProdukEksklusif
			{...{ 
				katalogProdukEksklusifData
				}}
		 /> 
		</>)  : (<></>)}
	</Layouts.FormContainerLayout>

	</Layouts.ViewContainerLayout>
  )
}
export default EditKatalogProdukEksklusifPage

