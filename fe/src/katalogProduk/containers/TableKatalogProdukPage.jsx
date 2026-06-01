
import React, { useEffect, useState, useContext} from 'react'
import { Button, Spinner } from "@/commons/components"
import * as Layouts from '@/commons/layouts';
import { Link } from "react-router";
import { useParams } from "@/commons/hooks/useParams"
import { HeaderContext } from "@/commons/components"
import { useNavigate } from "react-router";
import { useAuth } from '@/commons/auth';
import KatalogProdukTable from "../components/KatalogProdukTable";
import getListKatalogProduk from '../services/getListKatalogProduk'

const TableKatalogProdukPage = props => {
  const { checkPermission } = useAuth();
  const isAdministrator = checkPermission("administrator");
  const [isLoading, setIsLoading] = useState({
	tableKatalogProduk: false,

  });
  const { setTitle } = useContext(HeaderContext);

  useEffect(() => {
    setTitle("Katalog Produk")
  }, []);


const [listKatalogProduk, setListKatalogProduk] = useState()


useEffect(() => {
		
		const fetchData = async () => {
			try {
				setIsLoading(prev => ({...prev, tableKatalogProduk: true}))
				const { data: listKatalogProduk } = await getListKatalogProduk()
				setListKatalogProduk(listKatalogProduk.data)
			} finally {
				setIsLoading(prev => ({...prev, tableKatalogProduk: false}))
			}
		}
		fetchData()
  	}, [])

  return (
	<Layouts.ViewContainerLayout
		buttons={
			isAdministrator && (
			<>
			<Layouts.ViewContainerButtonLayout>
			  	<Link to={`/katalogproduk/add
			  	`}>
			  		<Button id="_QgWlN10CEfGELYfcAyZ6kQ" className="p-2" variant="primary">
			  		  Add
			  		</Button>
			  	</Link>

			  </Layouts.ViewContainerButtonLayout>
			</>
			)
		}
	>
<Layouts.ListContainerCardLayout
	title={"Katalog Produk"}
	singularName={"Katalog Produk"}
	items={[listKatalogProduk]}
	isLoading={isLoading.tableKatalogProduk}
>
	<KatalogProdukTable
		listKatalogProduk={listKatalogProduk}
		
	/>
</Layouts.ListContainerCardLayout>

	</Layouts.ViewContainerLayout>
  )
}
export default TableKatalogProdukPage

