import {useState} from "react";
import {Client} from "@/app/types";
import styles from "./clientCard.module.scss"
import {plans} from "@/app/data"

type ClientCardProps = {
    client: Client | null;
    membershipStatus: string;
    onClose: () => void;
    onVisit: () => void;
    onSell: (planId: number) => void;
};

const ClientCard = ({
                        client,
                        membershipStatus,
                        onClose,
                        onVisit,
                        onSell,
                    }: ClientCardProps) => {
    const [selectedPlanId, setSelectedPlanId] = useState<number>(
        plans[0]?.id ?? 1
    );
    const isActive = membershipStatus === "Активен";

    const formatDate = (date: string): string => new Date(`${date}T00:00:00`).toLocaleDateString("ru-RU", {
                day: "numeric",
                month: "long",
                year: "numeric",
            }).replace(/\s*г\.$/, " года");

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const plan = plans.find(
        plan => plan.id === client?.membership?.planId
    );

    return (
        <div className={styles.clientCard}>
            {!client ? (
                <p className={styles.empty}>
                    Выберите клиента, чтобы увидеть его подробности
                </p>
            ) : (
                <div className={styles.clientCardInfo}>
                    <table className={styles.infoTable}>
                        <tbody>
                        <tr>
                            <th scope="row">Имя</th>
                            <td>{client.name.split(" ")[0]}</td>
                        </tr>
                        <tr>
                            <th scope="row">Фамилия</th>
                            <td>{client.name.split(" ").slice(1).join(" ")}</td>
                        </tr>
                        <tr>
                            <th scope="row">Телефон</th>
                            <td>{client.phone}</td>
                        </tr>
                        <tr>
                            <th scope="row">Тариф</th>
                            <td>{plan?.title ?? "Нет абонемента"}</td>
                        </tr>
                        <tr>
                            <th scope="row">Статус</th>
                            <td>{membershipStatus}</td>
                        </tr>
                        {client.membership && (
                            <>
                                <tr>
                                    <th scope="row">Действует до</th>
                                    <td>
                                        {formatDate(client.membership.endDate)}
                                    </td>
                                </tr>
                                <tr>
                                    <th scope="row">Осталось посещений</th>
                                    <td>
                                        {client.membership.visitsLeft ?? "Безлимит"}
                                    </td>
                                </tr>
                            </>
                        )}
                        <tr>
                            <th scope="row">История посещений</th>
                            <td>
                                {client.visits.length === 0 ? (
                                    <span className={styles.muted}>
                                        Посещений пока не было
                                    </span>
                                ) : (
                                    <ul className={styles.visitList}>
                                        {[...client.visits].sort((a, b) => b.localeCompare(a)).map((visit, index) => (
                                                <li key={`${visit}-${index}`}>
                                                    <time dateTime={visit}>
                                                        {formatDate(visit)}
                                                    </time>
                                                </li>
                                            ))}
                                    </ul>
                                )}
                            </td>
                        </tr>
                        </tbody>
                    </table>
                    <div className={styles.actions}>
                        <button type="button" className={styles.actionButton} onClick={onClose}>
                            Закрыть подробности
                        </button>
                        <div className={styles.actionGroup}>
                            <div className={styles.visit}>
                                <p>Посещение</p>
                                <button type="button" className={styles.actionButton} onClick={onVisit} disabled={!isActive}>
                                    Отметить посещение
                                </button>
                            </div>
                            {!isActive && (
                                <p className={styles.muted}>
                                    Нет активного абонемента
                                </p>
                            )}
                        </div>
                        {!isActive && (
                            <div className={styles.actionGroup}>
                                <label htmlFor="membershipPlan">
                                    Продать абонемент
                                </label>
                                <select id="membershipPlan" className={styles.planSelect} value={selectedPlanId} onChange={e => setSelectedPlanId(Number(e.target.value))}>
                                    {plans.map(plan => (
                                        <option key={plan.id} value={plan.id}>
                                            {plan.title} - {plan.price.toLocaleString("ru-RU")} ₽
                                        </option>
                                    ))}
                                </select>
                                <button type="button" className={styles.actionButton} onClick={() => onSell(selectedPlanId)}>
                                    Продать
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ClientCard;