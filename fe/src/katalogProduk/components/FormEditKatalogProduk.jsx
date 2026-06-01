
import React from "react";
import { useNavigate, useSearchParams } from "react-router";
import { Controller, useForm } from "react-hook-form";
import {
  Button,
  Form,
  InputField,
  SelectionField,
  MultiSelectionField,
  VisualizationAttr,
  Spinner,
  Modal,
} from "@/commons/components";
import {
  ALLOWED_PERMISSIONS,
  findAllowedPermission,
} from "@/commons/constants/allowedPermission";
import cleanFormData from "@/commons/utils/cleanFormData";
import updateKatalogProduk from '../services/updateKatalogProduk'
import { notifyError, notifySuccess} from "@/commons/utils/toaster";
import * as Layouts from "@/commons/layouts";
import KatalogProdukFormFields from "./KatalogProdukFormFields";

const FormEditKatalogProduk = ({ 
	katalogProdukData
 }) => {
  const { 
    control, 
    handleSubmit,
  } = useForm()
  
  
  
  
  const navigate = useNavigate()
  
  const submit = (data) => {
    const cleanData = cleanFormData({
      ...katalogProdukData,
      ...data,
    })
    updateKatalogProduk({
      ...cleanData,
      id_produk: katalogProdukData?.id_produk,
    })
    .then(({ data: { data } }) => {
      navigate(`/katalogproduk`)
  	notifySuccess(`Katalog produk berhasil diperbarui!`);
    })
    .catch((error) => {
      console.error(error);
          notifyError(error);
    });
  }
  
  
  return (
	<div>
	  <Layouts.FormComponentLayout
		  title="Edit Katalog Produk" 
		  onSubmit={handleSubmit(submit)}
	
	    vas={[
		  ]}
	
		  formFields={[
        <KatalogProdukFormFields key="fields" control={control} defaultValues={katalogProdukData} />
		  ]}
	
		  itemsEvents={[
		    <Button id="_QgWlSF0CEfGELYfcAyZ6kQ" key="Submit" type="submit" variant="primary">Submit</Button>
	    ]}
	  />
	    
	</div>
  )
}

export default FormEditKatalogProduk
