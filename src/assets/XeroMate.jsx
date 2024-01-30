import '../xm.css'

export function XeroMate() {
    document.title = 'Xero Mate'
    return (
        <div className="xeroMateContainer">
            <div className="flexbox">
                <div className="sidebar-clmn">
                    <div className="row"><strong> <a> Dashboard</a> </strong></div>
                    <div className="row"><a>Client list</a></div>
                    <div className="row"><a>Settings</a></div>
                    <div className="row"><a>FAQ</a></div>
                    <div className="s-clmn5"><strong><a> Log out </a></strong></div>
                </div>
                
                <div className="dashboard-clmn">
                
                    <div className="title"><strong>XeroMate</strong></div><br></br>
                    <div className="rows"></div>
                    <div className="rows">Total Balance: $48,264 <hr/> </div>
                    <div className="card-row">&nbsp;&nbsp;&nbsp;&nbsp;
                            <div className="grid-cards">
                                <div className="card-1">Profit & loss card </div>
                                <div className="card-2">Expenses chart card</div>
                                <div className="card-3">Average money in</div>
                                <div className="card-4">Average money out</div>
                                <div className="card-5">Number of Purchases in a day</div>
                                <div className="card-6">Average payment amount</div>
                            </div>
                    </div>
                    <div className="main-cards"> 
                        <div className="mcard-1"> Account performance chart </div>

                    </div>
                    <div className="row"></div>
                </div>

                <div className="p-card">
                    <div className="prow-1"><strong><a>Stan Pilkadris</a></strong><br/>Profile</div>
                    <div className="prow-2"></div>
                    <div className="row"></div>
                    <div className="row"></div>
                    <div className="row"></div>
                </div>
            </div>
        </div>
    );
}



// Your component code here