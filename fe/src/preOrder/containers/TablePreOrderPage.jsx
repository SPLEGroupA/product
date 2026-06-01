
import React, { useEffect, useState, useContext} from 'react'
import { Button, Spinner } from "@/commons/components"
import * as Layouts from '@/commons/layouts';
import { Link } from "react-router";
import { useParams } from "@/commons/hooks/useParams"
import { HeaderContext } from "@/commons/components"
import { useNavigate } from "react-router";
import { useAuth } from '@/commons/auth';
import PreOrderTable from "../components/PreOrderTable";
import getListPreOrder from '../services/getListPreOrder'
import getListKatalogProduk from '@/katalogProduk/services/getListKatalogProduk'

const TablePreOrderPage = props => {
  const { isAuthenticated, checkPermission, currentUser } = useAuth();
  const isAdministrator = checkPermission("administrator");
  const [isLoading, setIsLoading] = useState({
	tablePreOrder: false,

  });
  const { setTitle } = useContext(HeaderContext);

  useEffect(() => {
    setTitle("Daftar Pre-Order")
  }, []);


const [listPreOrder, setListPreOrder] = useState()
const [productLookup, setProductLookup] = useState({})


useEffect(() => {
		
		const fetchData = async () => {
			if (!isAdministrator && !currentUser?.email) {
				return;
			}
			try {
				setIsLoading(prev => ({...prev, tablePreOrder: true}))
				const preOrderParams = isAdministrator ? {} : { customer_email: currentUser?.email || "" };
				const [preOrderResponse, katalogProdukResponse] = await Promise.all([
					getListPreOrder(preOrderParams),
					getListKatalogProduk(),
				])
				setListPreOrder(preOrderResponse?.data?.data ?? [])
				const katalogProdukList = katalogProdukResponse?.data?.data ?? [];
				setProductLookup(katalogProdukList.reduce((lookup, produk) => ({
					...lookup,
					[produk.id_produk]: produk.nama,
				}), {}))
			} finally {
				setIsLoading(prev => ({...prev, tablePreOrder: false}))
			}
		}
		fetchData()
  	}, [isAdministrator, currentUser?.email])

  return (
	<Layouts.ViewContainerLayout
		buttons={
			isAuthenticated && (
			<>
			<Layouts.ViewContainerButtonLayout>
			  	<Link to={`/preorder/add
			  	`}>
			  		<Button id="_R4Vr4F0CEfGELYfcAyZ6kQ" className="p-2" variant="primary">
			  		  Add
			  		</Button>
			  	</Link>

			  </Layouts.ViewContainerButtonLayout>
			</>
			)
		}
	>
<Layouts.ListContainerTableLayout
	title={"Daftar Pre-Order"}
	singularName={"Pre-Order"}
	items={[listPreOrder]}
	isLoading={isLoading.tablePreOrder}
>
	<PreOrderTable
		listPreOrder={listPreOrder}
		productLookup={productLookup}
		
	/>
</Layouts.ListContainerTableLayout>

	</Layouts.ViewContainerLayout>
  )
}
export default TablePreOrderPage

