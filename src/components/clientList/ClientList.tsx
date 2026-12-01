import { useState } from "react";
import styles from "./clientList.module.scss";
import type { Client } from "@/app/types";

type ClientsProps = {
    clients: Client[];
    onSelect: (client: Client) => void;
};

const ClientList = ({ clients, onSelect }: ClientsProps) => {
    const [search, setSearch] = useState("");

    const query = search.trim().toLowerCase();
    const phoneQuery = query.replace(/\D/g, "");

    const filteredClients = clients.filter(client =>
        query === "" ||
        client.name.toLowerCase().includes(query) ||
        (
            phoneQuery !== "" &&
            client.phone.replace(/\D/g, "").includes(phoneQuery)
        )
    );

    return (
        <div className={styles.clients}>
            <div className={styles.clientsSearch}>
                <h3>Клиенты:</h3>
                <input
                    type="search"
                    className={styles.clientsSearchField}
                    placeholder="Имя или телефон"
                    aria-label="Поиск по имени или телефону"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />
            </div>

            {filteredClients.length === 0 ? (
                <p>Клиенты не найдены</p>
            ) : (
                <ul>
                    {filteredClients.map(client => (
                        <li key={client.id} className={styles.listItem}>
                            <div className={styles.listItemInfo}>
                                <span>{client.name}</span>
                                <span>{client.phone}</span>
                            </div>
                            <button
                                onClick={() => onSelect(client)}
                                className={styles.listItemButton}
                            >
                                Выбрать
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default ClientList;