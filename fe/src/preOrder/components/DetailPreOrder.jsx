
import React, { useContext } from 'react';
import { useNavigate, Link } from "react-router";
import { useAuth } from '@/commons/auth';
import { Button, Detail, VisualizationAttr, Modal, Spinner } from '@/commons/components';
import { FiArrowLeft } from "react-icons/fi";

import deletePreOrder from '../services/deletePreOrder'
import * as Layouts from "@/commons/layouts";

const DetailPreOrder = ({ data }) => {
    const { checkPermission } = useAuth();
    const isAdministrator = checkPermission("administrator");
    const navigate = useNavigate();
    const [showModalKonfirmasiHapusPreOrder, setShowModalKonfirmasiHapusPreOrder] = React.useState(false); 
  
    const konfirmasi = async () => {
      await deletePreOrder({
        id_preorder: data.id_preorder,
      });
      navigate('/preorder');
    };
  
  return (
    <div className="not-prose space-y-4">
      <Link
        to="/preorder"
        className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/90 px-4 py-2 text-sm font-semibold text-rose-600 shadow-lg shadow-slate-950/10 backdrop-blur hover:bg-white"
      >
        <FiArrowLeft />
        Kembali
      </Link>

    <Layouts.DetailComponentLayout
      item={data}
      itemsAttrs={[
                {
                  id: "idPreorder",
                  condition: "",
                  label: "Id Preorder",
                  featureName: "id_preorder",
                }
        ,        {
                  id: "tanggalPreorder",
                  condition: "",
                  label: "Tanggal Preorder",
                  featureName: "tanggal_preorder",
                }
        ,        {
                  id: "statusPreorder",
                  condition: "",
                  label: "Status Preorder",
                  featureName: "status_preorder",
                }
        ,        {
                  id: "produkRef",
                  condition: "",
                  label: "Produk",
                  featureName: "produk_ref",
                }
        ,        {
                  id: "preorderQuantity",
                  condition: "",
                  label: "Quantity",
                  featureName: "quantity",
                }
        ,        {
                  id: "customerEmail",
                  condition: "",
                  label: "Customer Email",
                  featureName: "customer_email",
                }
        ,        {
                  id: "namaPelanggan",
                  condition: "",
                  label: "Nama Pelanggan",
                  featureName: "nama_pelanggan",
                }
        
      ]}
      itemsEvents={[
          isAdministrator && (
          <Button
            id="_R4VrzV0CEfGELYfcAyZ6kQ"
            variant="secondary"
            onClick={() => setShowModalKonfirmasiHapusPreOrder(true)}
          >
            Delete
          </Button>
          )
      ]}
      itemsModals={[
        <Modal
           isShow={showModalKonfirmasiHapusPreOrder}
           title={"Konfirmasi Hapus Pre-Order"}
        >
           <Link to=''><Button id="batal" variant="tertiary" onClick={() => setShowModalKonfirmasiHapusPreOrder(false)}>Batal</Button></Link>
          <Button
            id="_R4Vr0l0CEfGELYfcAyZ6kQ"
            variant="secondary"
            onClick={() => konfirmasi()}
          >
            Konfirmasi
          </Button>
        </Modal>
        
      ]}
    />
    </div>
  );
};

export default DetailPreOrder;
