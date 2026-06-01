
import React, { useEffect, useState, useContext} from 'react'
import * as Layouts from '@/commons/layouts';
import { useParams } from "@/commons/hooks/useParams"
import { HeaderContext } from "@/commons/components"

import DetailKatalogProdukEksklusif from '../components/DetailKatalogProdukEksklusif'
import getDetailKatalogProdukEksklusif from '../services/getDetailKatalogProdukEksklusif'

const DetailKatalogProdukEksklusifPage = props => {
  const { id_katalogproduk } = useParams()
  const [isLoading, setIsLoading] = useState({
	detailKatalogProdukEksklusif: false,

  });
  const { setTitle } = useContext(HeaderContext);

  useEffect(() => {
    setTitle("Detail Katalog Produk Eksklusif")
  }, []);


const [detailKatalogProdukEksklusif, setDetailKatalogProdukEksklusif] = useState()
useEffect(() => {
		const fetchData = async () => {
			try {
				setIsLoading(prev => ({...prev, detailKatalogProdukEksklusif: true}))
				const { data: detailKatalogProdukEksklusif } = await getDetailKatalogProdukEksklusif({ id_produk: id_katalogproduk })
				setDetailKatalogProdukEksklusif(detailKatalogProdukEksklusif.data)
			} finally {
				setIsLoading(prev => ({...prev, detailKatalogProdukEksklusif: false}))
			}
		}
		fetchData()
	}, [])

  return (
	<Layouts.ViewContainerLayout
	>
<Layouts.DetailContainerLayout
	title={"Detail Katalog Produk Eksklusif"}
	singularName={"Katalog Produk Eksklusif"}
	items={{...detailKatalogProdukEksklusif}}
	isLoading={isLoading.detailKatalogProdukEksklusif}
	isCorrelatedWithAnotherComponent={false}
>
	<DetailKatalogProdukEksklusif {...{ data : { ...detailKatalogProdukEksklusif }}} />
</Layouts.DetailContainerLayout>

	</Layouts.ViewContainerLayout>
  )
}
export default DetailKatalogProdukEksklusifPage

