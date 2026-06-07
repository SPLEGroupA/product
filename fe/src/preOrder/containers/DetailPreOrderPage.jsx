
import React, { useEffect, useState, useContext} from 'react'
import { Spinner } from "@/commons/components"
import * as Layouts from '@/commons/layouts';
import { useParams } from "@/commons/hooks/useParams"
import { HeaderContext } from "@/commons/components"

import DetailPreOrder from '../components/DetailPreOrder'
import getDetailPreOrder from '../services/getDetailPreOrder'

const DetailPreOrderPage = props => {
  const { id_preorder } = useParams()
  const [isLoading, setIsLoading] = useState({
	detailPreOrder: false,

  });
  const { setTitle } = useContext(HeaderContext);

  useEffect(() => {
    setTitle("Detail Pre-Order")
  }, []);


const [detailPreOrder, setDetailPreOrder] = useState()
useEffect(() => {
		const fetchData = async () => {
			try {
				setIsLoading(prev => ({...prev, detailPreOrder: true}))
				const { data: detailPreOrder } = await getDetailPreOrder({ id_preorder })
				setDetailPreOrder(detailPreOrder.data)
			} finally {
				setIsLoading(prev => ({...prev, detailPreOrder: false}))
			}
		}
		fetchData()
	}, [])

  return (
	<Layouts.ViewContainerLayout
	>
<Layouts.DetailContainerLayout
	title={"Detail Pre-Order"}
	singularName={"Pre-Order"}
	items={{...detailPreOrder}}
	isLoading={isLoading.detailPreOrder}
	isCorrelatedWithAnotherComponent={false}
>
	<DetailPreOrder {...{ data : { ...detailPreOrder }}} />
</Layouts.DetailContainerLayout>

	</Layouts.ViewContainerLayout>
  )
}
export default DetailPreOrderPage

