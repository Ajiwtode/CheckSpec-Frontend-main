import { validateToken } from '@/features/auth/services/authApi';
import React, { useCallback, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ActionService } from '../services/actionsAPIs';

interface SiteAddress {
    street_address?: string;
    suburb?: string;
    state?: string;
    postcode?: string;
    country?: string;
}

interface SelectedAction {
    action_title?: string;
    description?: string;
    priority?: string;
    status?: string;
    due_date?: string;
    assignee_name?: string;
    report_shared?: boolean;
    site_address_details?: {
        site_address?: SiteAddress;
    };
    inspection_details?: {
        title?: string;
        inspector_type?: string;
        status?: string;
    };
    image?: string;
}

interface ViewshareActionProps {
    selectedAction?: SelectedAction;
}

const ViewshareAction: React.FC<ViewshareActionProps> = () => {
    const { token } = useParams();
    const [actionDetails, setActionDetails] = useState<SelectedAction | null>(null);

    const validateUrl = useCallback(async () => {
        if (!token) return;

        try {
            const res = await validateToken(token);
            const object_id = res?.data?.data?.object_id;
            getActionDetail(object_id);
            console.log('Token validated:', object_id);
        } catch (error) {
            console.error('Error validating token:', error);
        }
    }, [token]);

    useEffect(() => {
        validateUrl();
    }, [validateUrl]);

    const getActionDetail = useCallback(async (object_id: string) => {
        try {
            const res = await ActionService.getActionDetailByIdPublic(object_id);
            setActionDetails(res.data);
            console.log('Action details:', res.data);
        } catch (error) {
            console.error('Error fetching action details:', error);
        }
    }, []);

    const siteAddress = actionDetails?.site_address_details?.site_address;
    const inspection = actionDetails?.inspection_details;

    return (
        <div className="container py-5">
            {/* 🔹 Page Heading */}
            <div className="mb-4 text-center">
                <h2 className="fw-bold">Action Report</h2>
                <p className="text-muted mb-0">View shared action details</p>
            </div>

            {/* 🔹 Card */}
            <div className="card shadow-sm">
                <div className="card-body">

                    {/* Action Title */}
                    <div className="mb-3">
                        <label className="form-label fw-semibold">Action Title</label>
                        <p className="form-control-plaintext">{actionDetails?.action_title ?? '—'}</p>
                    </div>

                    {/* Description */}
                    <div className="mb-3">
                        <label className="form-label fw-semibold">Description</label>
                        <p className="form-control-plaintext">{actionDetails?.description ?? '—'}</p>
                    </div>

                    <hr />

                    {/* Priority */}
                    <div className="row mb-3">
                        <div className="col-md-4 fw-semibold">Priority</div>
                        <div className="col-md-8">
                            {actionDetails?.priority ?? '—'}
                        </div>
                    </div>

                    {/* Status */}
                    <div className="row mb-3">
                        <div className="col-md-4 fw-semibold">Status</div>
                        <div className="col-md-8">
                            <span className={`badge ${actionDetails?.status === 'In-progress' ? 'bg-warning' : 'bg-success'}`}>
                                {actionDetails?.status ?? '—'}
                            </span>
                        </div>
                    </div>

                    {/* Due Date */}
                    <div className="row mb-3">
                        <div className="col-md-4 fw-semibold">Due Date</div>
                        <div className="col-md-8">
                            {actionDetails?.due_date
                                ? new Date(actionDetails.due_date).toLocaleDateString()
                                : '—'}
                        </div>
                    </div>

                    {/* Assignee */}
                    <div className="row mb-3">
                        <div className="col-md-4 fw-semibold">Assignee</div>
                        <div className="col-md-8">
                            {actionDetails?.assignee_name ?? '—'}
                        </div>
                    </div>

                    {/* Site Address */}
                    <div className="row mb-3">
                        <div className="col-md-4 fw-semibold">Site Address</div>
                        <div className="col-md-8">
                            {siteAddress
                                ? `${siteAddress.street_address ?? ''} ${siteAddress.suburb ?? ''}, ${siteAddress.state ?? ''} ${siteAddress.postcode ?? ''}, ${siteAddress.country ?? ''}`
                                : '—'}
                        </div>
                    </div>

                    {/* Report Shared */}
                    <div className="row mb-3">
                        <div className="col-md-4 fw-semibold">Report Shared</div>
                        <div className="col-md-8">
                            {actionDetails?.report_shared ? 'Yes' : 'No'}
                        </div>
                    </div>

                    {/* Inspection Details */}
                    {inspection && (
                        <>
                            <hr />
                            <div className="mb-3">
                                <h5 className="fw-semibold">Inspection Details</h5>
                                <div className="row mb-3">
                                    <div className="col-md-4 fw-semibold">Inspection Title</div>
                                    <div className="col-md-8">{inspection.title ?? '—'}</div>
                                </div>

                                <div className="row mb-3">
                                    <div className="col-md-4 fw-semibold">Inspector Type</div>
                                    <div className="col-md-8">{inspection.inspector_type ?? '—'}</div>
                                </div>

                                <div className="row mb-3">
                                    <div className="col-md-4 fw-semibold">Inspection Status</div>
                                    <div className="col-md-8">
                                        <span className={`badge ${inspection.status === 'SCHEDULED' ? 'bg-primary' : 'bg-secondary'}`}>
                                            {inspection.status ?? '—'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}

                    {/* Image */}
                    {actionDetails?.image && (
                        <div className="mb-3 text-center">
                            <img
                                src={actionDetails.image}
                                alt="Action Image"
                                className="img-fluid rounded"
                                style={{ maxWidth: '100%', height: 'auto' }}
                            />
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
};

export default ViewshareAction;
