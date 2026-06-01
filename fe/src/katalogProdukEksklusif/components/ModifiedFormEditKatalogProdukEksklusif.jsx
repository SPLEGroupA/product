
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
import updateKatalogProdukEksklusif from '../services/updateKatalogProdukEksklusif'
import { notifyError, notifySuccess} from "@/commons/utils/toaster";
import * as Layouts from "@/commons/layouts";
import KatalogProdukFormFields from "@/katalogProduk/components/KatalogProdukFormFields";

const ModifiedFormEditKatalogProdukEksklusif = ({ 
	katalogProdukEksklusifData
 }) => {
  const { 
    control, 
    handleSubmit,
  } = useForm()
  
  
  
  
  const navigate = useNavigate()
  
  const submit = (data) => {
    const cleanData = cleanFormData({
      ...katalogProdukEksklusifData,
      ...data,
    })
    updateKatalogProdukEksklusif({
      ...cleanData,
      id_produk: katalogProdukEksklusifData?.id_produk,
    })
    .then(({ data: { data } }) => {
      navigate(`/katalogprodukeksklusif`)
  	notifySuccess(`Produk eksklusif berhasil diperbarui!`);
    })
    .catch((error) => {
      console.error(error);
          notifyError(error);
    });
  }
  
  
  return (
	<div>
	  <Layouts.FormComponentLayout
		  title="Edit Produk Eksklusif" 
		  onSubmit={handleSubmit(submit)}
	
	    vas={[
		  ]}
	
		  formFields={[
        <KatalogProdukFormFields key="fields" control={control} defaultValues={katalogProdukEksklusifData} variant="exclusive" />
		  ]}
	
		  itemsEvents={[
		    <Button id="_SAT8B10CEfGELYfcAyZ6kQ" key="Submit" type="submit" variant="primary">Submit</Button>
	    ]}
	  />
	    
	</div>
  )
}

export default ModifiedFormEditKatalogProdukEksklusif
