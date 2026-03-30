import React, { useState } from "react";
import * as XLSX from "xlsx";
import styles from "../style/Form.module.css"
import { FaBoxes, FaShippingFast, FaBoxOpen } from "react-icons/fa";

export default function Form() {
    const [form, setForm] = useState({
        ref: "",
        client: "",
        description: "",
        format: "",
        stock_pf: 0,
        stock_fb: 0,
        arrivage: 0,
        cde_italie: 0
    })

    const handleChange = (e) => {
        const { name, value, type } = e.target
        setForm({ ...form, [name]: type === "number" ? Number(value) : value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const response = await fetch('http://127.0.0.1:8000/appro', {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form)
            })
            if (!response.ok) {
                throw new Error(`Erreur HTTP ! statut: ${response.status}`);
            }

            const data = await response.json();
            console.log("Produit enregistré :", data)
            alert("Produit enregistré avec succès ✅")

            setForm({
                ref: "",
                client: "",
                description: "",
                format: "",
                stock_pf: 0,
                stock_fb: 0,
                arrivage: 0,
                cde_italie: 0
            })

        } catch (err) {
            console.error("Erreur lors de l'envoi du formulaire :", err);
            alert("Erreur lors de l'envoi du formulaire ❌");
        }
    };
    const stock = form.stock_pf + form.stock_fb;
    const couverture = stock + form.arrivage + form.cde_italie;

    return (
        <div className="container mt-4">
            <h2 className="mb-4">Ajouter / Modifier un produit</h2>
            <form onSubmit={handleSubmit}>
                <div className="row g-3 mb-3">
                    <div className="col-md-4">
                        <label htmlFor="ref" className={`form-label  ${styles.label}`}>Référence (REF): </label>
                        <input id="ref" name="ref" placeholder="Ex: D109-007" value={form.ref} onChange={handleChange} className="form-control" />
                    </div>

                    <div className="col-md-4">
                        <label htmlFor="client" className={`form-label  ${styles.label}`}>Client : </label>
                        <input id="client" name="client" placeholder="Nom du client" value={form.client} onChange={handleChange} className="form-control" />
                    </div>

                    <div className="col-md-4">
                        <label htmlFor="description" className={`form-label  ${styles.label}`}>Description : </label>
                        <input id="description" name="description" placeholder="Description du produit" value={form.description} onChange={handleChange} className="form-control" />
                    </div>

                    <div className="col-md-4">
                        <label htmlFor="format" className={`form-label  ${styles.label}`}>Format : </label>
                        <input id="format" name="format" placeholder="Ex: D305×335 VI/IMP" value={form.format} onChange={handleChange} className="form-control" />
                    </div>

                    <div className="col-md-4">
                        <label htmlFor="stock_pf" className={`form-label  ${styles.label}`}>Stock PF : </label>
                        <div className={styles.inputIconWrapper}>
                            <input id="stock_pf" type="number" name="stock_pf" min={0} value={form.stock_pf} onChange={handleChange} className="form-control" placeholder="Stock PF" />
                        </div>
                    </div>

                    <div className="col-md-4">
                        <label htmlFor="stock_fb" className={`form-label  ${styles.label}`}>Stock FB : </label>
                        <div className={styles.inputIconWrapper}>
                            <input id="stock_fb" type="number" name="stock_fb" min={0} value={form.stock_fb} onChange={handleChange} className="form-control" placeholder="Stock FB" />
                        </div>
                    </div>

                    <div className="col-md-4">
                        <label htmlFor="arrivage" className={`form-label  ${styles.label}`}>Arrivage : </label>
                        <div className={styles.inputIconWrapper}>
                            <input id="arrivage" type="number" name="arrivage" min={0} value={form.arrivage} onChange={handleChange} className="form-control" placeholder="Arrivage" />
                        </div>
                    </div>

                    <div className="col-md-4">
                        <label htmlFor="cde_italie" className="form-label">Cde Italie : </label>
                        <div className={styles.inputIconWrapper}>
                            <input id="cde_italie" type="number" name="cde_italie" min={0} value={form.cde_italie} onChange={handleChange} className="form-control" placeholder="Cde Italie" />
                        </div>
                    </div>

                    <div className="col-md-4">
                        <label htmlFor="stock" className="form-label">Stock Total : </label>
                        <div className={styles.inputIconWrapper}>
                            <input id="stock" type="number" readOnly value={stock} className="form-control" placeholder="Stock" />
                        </div>
                    </div>

                    <div className="col-md-12">
                        <label htmlFor="couverture" className="form-label">Couverture : </label>
                        <div className={styles.inputIconWrapper}>
                            <input id="couverture" type="number" readOnly value={couverture} className="form-control" placeholder="Couverture" />
                        </div>
                    </div>

                    <div className="col-12 mt-3">
                        <button type="submit" className="btn btn-primary w-100">Enregistrer</button>
                    </div>
                </div>
            </form>
            <div className="row mt-5">
                <div className={`col-5 ms-3 ${styles.statsCard}`}>
                    <div className={styles.statsCardIcon}>
                        <FaBoxes />
                    </div>
                    <div className={styles.statsCardText}>
                        <span className={styles.statsCardLabel}>Stock</span>
                        <span className={styles.statsCardValue}>{stock}</span>
                    </div>
                </div>

                <div className={`col-6 ms-5 ${styles.statsCard}`}>
                    <div className={styles.statsCardIcon}>
                        <FaShippingFast />
                    </div>
                    <div className={styles.statsCardText}>
                        <span className={styles.statsCardLabel}>Couverture</span>
                        <span className={styles.statsCardValue}>{couverture}</span>
                    </div>
                </div>

            </div>
        </div>)
    }