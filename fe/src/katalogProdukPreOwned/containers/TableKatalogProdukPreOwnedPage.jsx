
import React, { useEffect, useState, useContext} from 'react'
import { Button, Spinner } from "@/commons/components"
import * as Layouts from '@/commons/layouts';
import { Link } from "react-router";
import { useParams } from "@/commons/hooks/useParams"
import { HeaderContext } from "@/commons/components"
import { useNavigate } from "react-router";
import { useAuth } from '@/commons/auth';
import KatalogProdukPreOwnedTable from "../components/KatalogProdukPreOwnedTable";
import getkatalogprodukpreowned from '../services/getkatalogprodukpreowned'

const TableKatalogProdukPreOwnedPage = props => {
  const { checkPermission } = useAuth();
  const isAdministrator = checkPermission("administrator");
  const [isLoading, setIsLoading] = useState({
	tableKatalogProdukPreOwned: false,

  });
  const { setTitle } = useContext(HeaderContext);

  useEffect(() => {
    setTitle("Katalog Produk Pre-Owned")
  }, []);


const [katalogprodukpreowned, setkatalogprodukpreowned] = useState()


useEffect(() => {
		
		const fetchData = async () => {
			try {
				setIsLoading(prev => ({...prev, tableKatalogProdukPreOwned: true}))
				const { data: katalogprodukpreowned } = await getkatalogprodukpreowned()
				setkatalogprodukpreowned(katalogprodukpreowned.data)
			} finally {
				setIsLoading(prev => ({...prev, tableKatalogProdukPreOwned: false}))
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
			  	<Link to={`/katalogprodukpreowned/add
			  	`}>
			  		<Button id="_SKS-eF0CEfGELYfcAyZ6kQ" className="p-2" variant="primary">
			  		  Add
			  		</Button>
			  	</Link>

			  </Layouts.ViewContainerButtonLayout>
			</>
			)
		}
	>
<Layouts.ListContainerCardLayout
	title={"Katalog Produk Pre-Owned"}
	singularName={"Produk Pre-Owned"}
	items={[katalogprodukpreowned]}
	isLoading={isLoading.tableKatalogProdukPreOwned}
>
	<KatalogProdukPreOwnedTable
		katalogprodukpreowned={katalogprodukpreowned}
		
	/>
</Layouts.ListContainerCardLayout>

	</Layouts.ViewContainerLayout>
  )
}
export default TableKatalogProdukPreOwnedPage

