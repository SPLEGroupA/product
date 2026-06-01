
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
import saveKatalogProdukPreOwned from '../services/saveKatalogProdukPreOwned'
import { notifyError, notifySuccess} from "@/commons/utils/toaster";
import * as Layouts from "@/commons/layouts";
import KatalogProdukFormFields from "@/katalogProduk/components/KatalogProdukFormFields";

const ModifiedFormAddKatalogProdukPreOwned = ({ 
 }) => {
  const { 
    control, 
    handleSubmit,
  } = useForm()
  
  
  
  
  const navigate = useNavigate()
  
  const submit = (data) => {
    const cleanData = cleanFormData(data)
    saveKatalogProdukPreOwned({
      ...cleanData,
    })
    .then(({ data: { data } }) => {
      navigate(`/katalogprodukpreowned`)
  	notifySuccess(`Produk pre-owned berhasil ditambahkan!`);
    })
    .catch((error) => {
      console.error(error);
          notifyError(error);
    });
  }
  
  
  return (
	<div>
	  <Layouts.FormComponentLayout
		  title="Tambah Produk Pre-Owned" 
		  onSubmit={handleSubmit(submit)}
	
	    vas={[
		  ]}
	
		  formFields={[
        <KatalogProdukFormFields key="fields" control={control} variant="preowned" />
		  ]}
	
		  itemsEvents={[
		    <Button id="_SKcvdl0CEfGELYfcAyZ6kQ" key="Submit" type="submit" variant="primary">Submit</Button>
	    ]}
	  />
	    
	</div>
  )
}

export default ModifiedFormAddKatalogProdukPreOwned
