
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
import saveKatalogProdukEksklusif from '../services/saveKatalogProdukEksklusif'
import { notifyError, notifySuccess} from "@/commons/utils/toaster";
import * as Layouts from "@/commons/layouts";
import KatalogProdukFormFields from "@/katalogProduk/components/KatalogProdukFormFields";

const ModifiedFormAddKatalogProdukEksklusif = ({ 
 }) => {
  const { 
    control, 
    handleSubmit,
  } = useForm()
  
  
  
  
  const navigate = useNavigate()
  
  const submit = (data) => {
    const cleanData = cleanFormData(data)
    saveKatalogProdukEksklusif({
      ...cleanData,
    })
    .then(({ data: { data } }) => {
      navigate(`/katalogprodukeksklusif`)
  	notifySuccess(`Produk eksklusif berhasil ditambahkan!`);
    })
    .catch((error) => {
      console.error(error);
          notifyError(error);
    });
  }
  
  
  return (
	<div>
	  <Layouts.FormComponentLayout
		  title="Tambah Produk Eksklusif" 
		  onSubmit={handleSubmit(submit)}
	
	    vas={[
		  ]}
	
		  formFields={[
        <KatalogProdukFormFields key="fields" control={control} variant="exclusive" />
		  ]}
	
		  itemsEvents={[
		    <Button id="_SATU8l0CEfGELYfcAyZ6kQ" key="Submit" type="submit" variant="primary">Submit</Button>
	    ]}
	  />
	    
	</div>
  )
}

export default ModifiedFormAddKatalogProdukEksklusif
