import '../xm.css'

export function XeroMate() {
    return (
        <div className="xeroMateContainer">
            <div className="flexbox">
                <div className="sidebar-clmn">
                    <div className="row"><strong> <a> Dashboard</a> </strong></div>
                    <div className="row">Client list</div>
                    <div className="row">column1 3</div>
                    <div className="row">column1 4</div>
                    <div className="d-clmn5"><strong><a> Log out</a></strong></div>
                </div>
                
                <div className="dashboard-clmn">
                
                    <div className="row"><strong>XeroMate</strong></div><br></br>
                    <div className="row">filter by [Client xyz]&nbsp;&nbsp;&nbsp;&nbsp;  [apply_button]</div>
                    <div className="row">Horizontally stacked cards</div>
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
                    <div className="row"></div>
                    <div className="row"></div>
                </div>

                <div className="column3">
                    <div className="row"><strong>Stan Pilkadris</strong></div>
                    <div className="row"></div>
                    <div className="row"></div>
                    <div className="row"></div>
                    <div className="row"></div>
                </div>
            </div>
        </div>
    );
}



// Your component code here