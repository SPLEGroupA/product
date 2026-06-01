
import React, { useEffect, useState, useContext} from 'react'
import * as Layouts from '@/commons/layouts';
import { useParams } from "@/commons/hooks/useParams"
import { HeaderContext } from "@/commons/components"

import DetailKatalogProduk from '../components/DetailKatalogProduk'
import getDetailKatalogProduk from '../services/getDetailKatalogProduk'

const DetailKatalogProdukPage = props => {
  const { id_katalogproduk } = useParams()
  const [isLoading, setIsLoading] = useState({
	detailKatalogProduk: false,

  });
  const { setTitle } = useContext(HeaderContext);

  useEffect(() => {
    setTitle("Detail Katalog Produk")
  }, []);


const [detailKatalogProduk, setDetailKatalogProduk] = useState()
useEffect(() => {
		const fetchData = async () => {
			try {
				setIsLoading(prev => ({...prev, detailKatalogProduk: true}))
				const { data: detailKatalogProduk } = await getDetailKatalogProduk({ id_produk: id_katalogproduk })
				setDetailKatalogProduk(detailKatalogProduk.data)
			} finally {
				setIsLoading(prev => ({...prev, detailKatalogProduk: false}))
			}
		}
		fetchData()
	}, [])

  return (
	<Layouts.ViewContainerLayout
	>
<Layouts.DetailContainerLayout
	title={"Detail Katalog Produk"}
	singularName={"Katalog Produk"}
	items={{...detailKatalogProduk}}
	isLoading={isLoading.detailKatalogProduk}
	isCorrelatedWithAnotherComponent={false}
>
	<DetailKatalogProduk {...{ data : { ...detailKatalogProduk }}} />
</Layouts.DetailContainerLayout>

	</Layouts.ViewContainerLayout>
  )
}
export default DetailKatalogProdukPage

