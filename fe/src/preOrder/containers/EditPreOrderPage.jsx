
import React, { useEffect, useState, useContext} from 'react'
import { Button, Spinner } from "@/commons/components"
import * as Layouts from '@/commons/layouts';
import { Link } from "react-router";
import { useParams } from "@/commons/hooks/useParams"
import { HeaderContext } from "@/commons/components"
import { useSearchParams } from "react-router";
import FormEditPreOrder from '../components/FormEditPreOrder'
import getPreOrderData from '../services/getPreOrderData'

const EditPreOrderPage = props => {
  const { id_preorder } = useParams()
  const [isLoading, setIsLoading] = useState({
	editPreOrder: false,

  });
  const { setTitle } = useContext(HeaderContext);

  useEffect(() => {
    setTitle("Edit Pre-Order")
  }, []);


const [preOrderData, setPreOrderData] = useState()

  useEffect(() => {
    const fetch = async () => {
	  setIsLoading(prev => ({...prev, editPreOrder: true}))
      const { data: preOrderDataResponse } = await getPreOrderData({ id_preorder })

	  setPreOrderData(preOrderDataResponse.data)
	  setIsLoading(prev => ({...prev, editPreOrder: false}))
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
		singularName={"Pre-Order"}
		isLoading={isLoading.editPreOrder}
	>
		{preOrderData ? 
		(<>
		 <FormEditPreOrder
			{...{ 
				preOrderData
				}}
		 /> 
		</>)  : (<></>)}
	</Layouts.FormContainerLayout>

	</Layouts.ViewContainerLayout>
  )
}
export default EditPreOrderPage

