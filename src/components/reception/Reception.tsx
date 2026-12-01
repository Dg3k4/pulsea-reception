"use client";

import React, {useState} from 'react';
import styles from "./reception.module.scss";
import ClientList from "@/components/clientList/ClientList";
import {clients as initialClients, plans} from "@/app/data";
import ClientCard from "@/components/clientCard/ClientCard";
import {Client} from "@/app/types";

const getMembershipStatus = (membership: Client["membership"]) => {
    if (!membership) return "Нет абонемента";

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (new Date(`${membership.endDate}T00:00:00`) < today) {
        return "Истёк";
    }

    if (membership.visitsLeft === 0) {
        return "Занятия закончились";
    }

    return "Активен";
};

const toDateString = (date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
};

const Reception = () => {
    const [clients, setClients] = useState<Client[]>(initialClients)
    const [selectedClientId, setSelectedClientId] = useState<number | null>(null)
    const [selectionVersion, setSelectionVersion] = useState(0)

    const selectedClient =
        clients.find(client => client.id === selectedClientId) ?? null

    const membershipStatus = getMembershipStatus(
        selectedClient?.membership ?? null
    )

    const selectClient = (client: Client) => {
        setSelectedClientId(client.id)
        setSelectionVersion(prev => prev + 1)
    }

    const closeCard = () => {
        setSelectedClientId(null)
    }

    const markVisit = () => {
        if (selectedClientId === null) return;

        const today = toDateString(new Date())

        setClients(prev =>
            prev.map(client => {
                if (client.id !== selectedClientId) return client

                const membership = client.membership

                if (!membership || getMembershipStatus(membership) !== "Активен") {
                    return client
                }

                return {
                    ...client,
                    membership: {
                        ...membership,
                        visitsLeft: membership.visitsLeft === null
                            ? null
                            : membership.visitsLeft - 1,
                    },
                    visits: [today, ...client.visits],
                }
            })
        );
    };

    const sellMembership = (planId: number) => {
        if (selectedClientId === null) return;

        const plan = plans.find(plan => plan.id === planId)
        if (!plan) return;

        const endDate = new Date()
        endDate.setDate(endDate.getDate() + plan.days - 1)

        const newMembership = {
            planId: plan.id,
            endDate: toDateString(endDate),
            visitsLeft: plan.visits,
        };

        setClients(prev =>
            prev.map(client => {
                if (
                    client.id !== selectedClientId ||
                    getMembershipStatus(client.membership) === "Активен"
                ) {
                    return client
                }

                return {
                    ...client,
                    membership: newMembership,
                }
            })
        )
    }

    return (
        <main className={styles.reception}>
            <h1 className={styles.headLabel}>Ресепшн</h1>
            <div className={styles.content}>
                <ClientList clients={clients} onSelect={selectClient}/>
                <ClientCard
                    key={selectionVersion}
                    client={selectedClient}
                    membershipStatus={membershipStatus}
                    onClose={closeCard}
                    onVisit={markVisit}
                    onSell={sellMembership}
                />
            </div>
        </main>
    );
};

export default Reception;