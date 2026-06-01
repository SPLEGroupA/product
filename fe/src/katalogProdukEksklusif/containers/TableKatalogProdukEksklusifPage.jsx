
import React, { useEffect, useState, useContext} from 'react'
import { Button, Spinner } from "@/commons/components"
import * as Layouts from '@/commons/layouts';
import { Link } from "react-router";
import { useParams } from "@/commons/hooks/useParams"
import { HeaderContext } from "@/commons/components"
import { useNavigate } from "react-router";
import { useAuth } from '@/commons/auth';
import KatalogProdukEksklusifTable from "../components/KatalogProdukEksklusifTable";
import getkatalogprodukeksklusif from '../services/getkatalogprodukeksklusif'

const TableKatalogProdukEksklusifPage = props => {
  const { checkPermission } = useAuth();
  const isAdministrator = checkPermission("administrator");
  const [isLoading, setIsLoading] = useState({
	tableKatalogProdukEksklusif: false,

  });
  const { setTitle } = useContext(HeaderContext);

  useEffect(() => {
    setTitle("Katalog Produk Eksklusif")
  }, []);


const [katalogprodukeksklusif, setkatalogprodukeksklusif] = useState()


useEffect(() => {
		
		const fetchData = async () => {
			try {
				setIsLoading(prev => ({...prev, tableKatalogProdukEksklusif: true}))
				const { data: katalogprodukeksklusif } = await getkatalogprodukeksklusif()
				setkatalogprodukeksklusif(katalogprodukeksklusif.data)
			} finally {
				setIsLoading(prev => ({...prev, tableKatalogProdukEksklusif: false}))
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
			  	<Link to={`/katalogprodukeksklusif/add
			  	`}>
			  		<Button id="_SAKLCF0CEfGELYfcAyZ6kQ" className="p-2" variant="primary">
			  		  Add
			  		</Button>
			  	</Link>

			  </Layouts.ViewContainerButtonLayout>
			</>
			)
		}
	>
<Layouts.ListContainerCardLayout
	title={"Katalog Produk Eksklusif"}
	singularName={"Produk Eksklusif"}
	items={[katalogprodukeksklusif]}
	isLoading={isLoading.tableKatalogProdukEksklusif}
>
	<KatalogProdukEksklusifTable
		katalogprodukeksklusif={katalogprodukeksklusif}
		
	/>
</Layouts.ListContainerCardLayout>

	</Layouts.ViewContainerLayout>
  )
}
export default TableKatalogProdukEksklusifPage

