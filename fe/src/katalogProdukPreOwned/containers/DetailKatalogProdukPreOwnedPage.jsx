
import React, { useEffect, useState, useContext} from 'react'
import * as Layouts from '@/commons/layouts';
import { useParams } from "@/commons/hooks/useParams"
import { HeaderContext } from "@/commons/components"

import DetailKatalogProdukPreOwned from '../components/DetailKatalogProdukPreOwned'
import getDetailKatalogProdukPreOwned from '../services/getDetailKatalogProdukPreOwned'

const DetailKatalogProdukPreOwnedPage = props => {
  const { id_katalogproduk } = useParams()
  const [isLoading, setIsLoading] = useState({
	detailKatalogProdukPreOwned: false,

  });
  const { setTitle } = useContext(HeaderContext);

  useEffect(() => {
    setTitle("Detail Katalog Produk Pre-Owned")
  }, []);


const [detailKatalogProdukPreOwned, setDetailKatalogProdukPreOwned] = useState()
useEffect(() => {
		const fetchData = async () => {
			try {
				setIsLoading(prev => ({...prev, detailKatalogProdukPreOwned: true}))
				const { data: detailKatalogProdukPreOwned } = await getDetailKatalogProdukPreOwned({ id_produk: id_katalogproduk })
				setDetailKatalogProdukPreOwned(detailKatalogProdukPreOwned.data)
			} finally {
				setIsLoading(prev => ({...prev, detailKatalogProdukPreOwned: false}))
			}
		}
		fetchData()
	}, [])

  return (
	<Layouts.ViewContainerLayout
	>
<Layouts.DetailContainerLayout
	title={"Detail Katalog Produk Pre-Owned"}
	singularName={"Katalog Produk Pre-Owned"}
	items={{...detailKatalogProdukPreOwned}}
	isLoading={isLoading.detailKatalogProdukPreOwned}
	isCorrelatedWithAnotherComponent={false}
>
	<DetailKatalogProdukPreOwned {...{ data : { ...detailKatalogProdukPreOwned }}} />
</Layouts.DetailContainerLayout>

	</Layouts.ViewContainerLayout>
  )
}
export default DetailKatalogProdukPreOwnedPage

